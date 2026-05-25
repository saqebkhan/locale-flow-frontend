import { ref } from 'vue';
import { useTranslationStore } from '../stores/translation';
import { useNotificationStore } from '../stores/notification';
import { TRANSLATION_STATUS, REQUEST_ACTIONS } from '../constants';
import { LANGUAGES } from '../utils/languages';
import { translationService } from '../services/translationService';

export const useTranslationActions = (
  projectId: string, 
  project: any, 
  triggerConfirm: (config: any) => void
) => {
  const translationStore = useTranslationStore();
  const notifications = useNotificationStore();

  const translatingAI = ref<Record<string, boolean>>({});
  const isBulkTranslating = ref(false);
  const uploadingBulk = ref(false);

  const approveTranslation = async (t: any) => {
    const action = t.requestedAction || (t.status === TRANSLATION_STATUS.AI_SUGGESTED ? REQUEST_ACTIONS.CREATE : REQUEST_ACTIONS.UPDATE);
    let confirmText = 'Confirm and Approve';
    let message = `Approve the ${t.language} translation?`;

    if (action === REQUEST_ACTIONS.CREATE || t.status === TRANSLATION_STATUS.AI_SUGGESTED) {
      confirmText = 'Approve and Add';
      message = `Add this ${t.status === TRANSLATION_STATUS.AI_SUGGESTED ? 'AI-suggested' : 'new'} ${t.language} translation to ${translationStore.activeEnvironment}? ${project.value?.restrictedEnvironments?.includes(translationStore.activeEnvironment) ? '(Requires Admin approval)' : ''}`;
    } else if (action === REQUEST_ACTIONS.UPDATE) {
      confirmText = 'Approve and Update';
      message = `Update the ${t.language} translation with the new value?`;
    } else if (action === REQUEST_ACTIONS.DELETE) {
      confirmText = 'Approve and Delete';
      message = `Permanently delete the ${t.language} translation?`;
    }

    triggerConfirm({
      title: 'Approve Request',
      message,
      type: 'info',
      confirmText,
      onConfirm: async () => {
        await translationStore.approveTranslation(t._id);
        await translationStore.fetchGlobalPendingCount(projectId);
      }
    });
  };

  const rejectTranslation = async (t: any) => {
    const action = t.requestedAction || (t.status === TRANSLATION_STATUS.AI_SUGGESTED ? REQUEST_ACTIONS.CREATE : REQUEST_ACTIONS.UPDATE);
    let confirmText = 'Just Reject';
    let extraText = 'Reject and Delete';
    let message = 'How would you like to handle this rejection?';

    if (t.status === TRANSLATION_STATUS.AI_SUGGESTED) {
      triggerConfirm({
        title: 'Reject AI Suggestion',
        message: `Delete this AI-suggested ${t.language} translation?`,
        type: 'warning',
        confirmText: 'Reject and Delete',
        onConfirm: async () => {
          await translationStore.rejectTranslation(t._id, { deleteRecord: true });
          await translationStore.fetchGlobalPendingCount(projectId);
        }
      });
      return;
    }

    if (action === REQUEST_ACTIONS.CREATE) {
      confirmText = 'Reject and Keep (as rejected)';
      extraText = 'Reject and Delete';
      message = 'Reject this new translation request. Delete it entirely or keep it marked as rejected?';
    } else if (action === REQUEST_ACTIONS.UPDATE) {
      confirmText = 'Reject and Keep Old Value';
      extraText = 'Reject and Delete Key';
      message = 'Reject this update. Keep the original approved value or delete the entire translation?';
    } else if (action === REQUEST_ACTIONS.DELETE) {
      confirmText = 'Reject and Keep';
      extraText = 'Confirm Deletion Anyway';
      message = 'Reject the deletion request. Keep the translation or proceed with deletion?';
    }

    triggerConfirm({
      title: 'Decline Request',
      message,
      type: 'warning',
      confirmText,
      extraText,
      onConfirm: async () => {
        await translationStore.rejectTranslation(t._id);
        await translationStore.fetchGlobalPendingCount(projectId);
      },
      onExtra: async () => {
        await translationStore.rejectTranslation(t._id, { deleteRecord: true });
        await translationStore.fetchGlobalPendingCount(projectId);
      }
    });
  };

  const aiTranslateKey = async (group: any) => {
    const sourceTranslation = group.values.find(
      (v: any) => !v.isMissingTranslation && v.value && v.value !== 'Missing translation...' && v.value.trim() !== ''
    );
    
    if (!sourceTranslation?.value) {
      notifications.warning('Source value required. Please fill at least one language.');
      return;
    }

    const targetLanguages = project.value.languages.filter(
      (lang: string) => !group.values.some(
        (v: any) => v.language === lang && !v.isMissingTranslation && v.value && v.value !== 'Missing translation...' && v.value.trim() !== ''
      )
    );

    if (targetLanguages.length === 0) {
      notifications.info('All languages are already translated for this key.');
      return;
    }
    
    translatingAI.value[group.key] = true;
    try {
      const { data } = await translationService.aiTranslate(
        sourceTranslation.value,
        targetLanguages,
        LANGUAGES.find(l => l.code === sourceTranslation.language)?.name || sourceTranslation.language
      );
      
      for (const [lang, value] of Object.entries(data)) {
        const existing = group.values.find((v: any) => v.language === lang);
        
        if (existing && !existing.isMissingTranslation) {
          await translationStore.updateTranslation(existing._id, value as string, 'AI_SUGGESTED');
        } else {
          await translationStore.saveTranslation(projectId, {
            language: lang,
            namespace: group.namespace,
            key: group.key,
            value: value as string,
            status: 'AI_SUGGESTED'
          });
        }
      }
      
      notifications.success(`✨ AI Magic: ${targetLanguages.length} translations filled for "${group.key}"`);
    } catch (err: any) {
      console.error('AI Fill Error:', err);
      notifications.error(err.response?.data?.message || 'AI translation failed. Please check your network or API key.');
    } finally {
      translatingAI.value[group.key] = false;
    }
  };

  const bulkAutoFill = async () => {
    if (translationStore.translations.length === 0) {
      notifications.info('No keys available to translate.');
      return;
    }

    const groups: Record<string, any> = {};
    translationStore.translations.forEach(t => {
      const groupKey = `${t.namespace}:${t.key}`;
      if (!groups[groupKey]) {
        groups[groupKey] = { key: t.key, namespace: t.namespace, values: [] };
      }
      groups[groupKey].values.push(t);
    });
    
    const allGroups = Object.values(groups);
    
    isBulkTranslating.value = true;
    try {
      notifications.info(`Starting Bulk AI Fill for ${allGroups.length} keys...`);
      for (const group of allGroups) {
        await aiTranslateKey(group);
      }
      notifications.success('✨ Bulk AI Auto-fill process completed!');
    } catch (err) {
      notifications.error('Bulk AI processing encountered an error.');
    } finally {
      isBulkTranslating.value = false;
    }
  };

  const handleBulkUpload = async (
    bulkUploadData: string,
    activeEnvironment: string,
    newLanguagesToRegister: string[] = [],
    fetchProjectData?: () => Promise<void>
  ) => {
    uploadingBulk.value = true;
    try {
      const parsed = JSON.parse(bulkUploadData);
      const res = await translationService.bulkUpload({
        projectId,
        data: parsed,
        environment: activeEnvironment,
        newLanguagesToRegister,
      });
      const { insertedCount, updatedCount, newLanguagesRegistered } = res.data as any;
      const parts = [];
      if (insertedCount > 0) parts.push(`${insertedCount} new keys imported`);
      if (updatedCount > 0) parts.push(`${updatedCount} keys merged`);
      if (newLanguagesRegistered?.length > 0) parts.push(`${newLanguagesRegistered.length} language(s) registered`);
      notifications.success('✅ Bulk upload complete! ' + (parts.join(', ') || ''));
      // Refresh both translations and project data (so new languages appear in filter dropdowns)
      await translationStore.fetchTranslations(projectId);
      if (fetchProjectData) await fetchProjectData();
      return true;
    } catch (err: any) {
      notifications.error(err.response?.data?.message || 'Bulk upload failed');
      return false;
    } finally {
      uploadingBulk.value = false;
    }
  };


  const saveTranslation = async (newTranslation: any) => {
    if (!newTranslation.key || !newTranslation.value || !newTranslation.language) {
      notifications.warning('Key, Value, and Language are required');
      return false;
    }
    await translationStore.saveTranslation(projectId, newTranslation);
    await translationStore.fetchGlobalPendingCount(projectId);
    return true;
  };

  const updateTranslation = async (editingTranslation: any) => {
    await translationStore.updateTranslation(editingTranslation._id, editingTranslation.value);
    await translationStore.fetchGlobalPendingCount(projectId);
    return true;
  };

  const deleteKeyGroup = (key: string, isEditor: boolean) => {
    triggerConfirm({
      title: 'Delete Key',
      message: project.value?.restrictedEnvironments?.includes(translationStore.activeEnvironment) && isEditor
        ? `Request deletion of key "${key}" and all associated translations from ${translationStore.activeEnvironment}? This will require Admin approval.`
        : `Delete key "${key}" and all translations?`,
      type: 'danger',
      onConfirm: async () => {
        await translationStore.deleteKey(projectId, key);
        await translationStore.fetchGlobalPendingCount(projectId);
      }
    });
  };

  const confirmDeleteTranslation = (t: any, isEditor: boolean) => {
    triggerConfirm({
      title: 'Delete Translation?',
      message: project.value?.restrictedEnvironments?.includes(t.environment) && isEditor 
        ? `Request deletion of the ${t.language} translation from ${t.environment}? This will require Admin approval.`
        : `Delete the ${t.language} translation?`,
      type: 'danger',
      onConfirm: async () => {
        await translationStore.deleteTranslation(t._id);
        await translationStore.fetchGlobalPendingCount(projectId);
      }
    });
  };

  return {
    translatingAI,
    isBulkTranslating,
    uploadingBulk,
    approveTranslation,
    rejectTranslation,
    aiTranslateKey,
    bulkAutoFill,
    handleBulkUpload,
    saveTranslation,
    updateTranslation,
    deleteKeyGroup,
    confirmDeleteTranslation,
  };
};
