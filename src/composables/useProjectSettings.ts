import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useTranslationStore } from '../stores/translation';
import { useNotificationStore } from '../stores/notification';
import { projectService } from '../services/projectService';
import { initializeSdk } from '../services/i18n';
import { ROLES } from '../constants';

export const useProjectSettings = (projectId: string, triggerConfirm: (config: any) => void) => {
  const auth = useAuthStore();
  const translationStore = useTranslationStore();
  const notifications = useNotificationStore();

  const project = ref<any>(null);
  const keys = ref<any[]>([]);
  const members = ref<any[]>([]);
  const loadingProject = ref(true);

  const addingLanguage = ref(false);
  const invitingMember = ref(false);
  const creatingEnvironment = ref(false);
  const generatingKey = ref(false);
  const newKeyRaw = ref('');
  const showNewKeyModal = ref(false);

  const fetchProjectData = async () => {
    loadingProject.value = true;
    try {
      const [pRes, kRes, mRes] = await Promise.all([
        projectService.getById(projectId),
        projectService.getKeys(projectId),
        projectService.getMembers(projectId)
      ]);
      project.value = pRes.data;
      keys.value = kRes.data;
      members.value = mRes.data;
      
      const activeKey = kRes.data.find((k: any) => k.status === 'ACTIVE')?.key || kRes.data[0]?.key;
      if (activeKey) {
        initializeSdk(projectId, activeKey);
      }
      
      const currentUserMembership = mRes.data.find((m: any) => m.userId?._id === auth.user?._id);
      const role = currentUserMembership?.role || (pRes.data.owner === auth.user?._id ? ROLES.OWNER : ROLES.VIEWER);
      auth.setCurrentProjectRole(role);
      translationStore.restrictedEnvironments = pRes.data.restrictedEnvironments || [];

      // Also fetch global pending stats
      await translationStore.fetchGlobalPendingCount(projectId);
    } catch (err) {
      notifications.error('Failed to load project details');
    } finally {
      loadingProject.value = false;
    }
  };

  const inviteMember = async (payload: { email: string, role: string }) => {
    invitingMember.value = true;
    try {
      await projectService.inviteMember(projectId, payload as any);
      notifications.success('Invitation sent!');
      await fetchProjectData();
    } catch (err: any) {
      notifications.error(err.response?.data?.message || 'Failed to send invitation');
    } finally {
      invitingMember.value = false;
    }
  };

  const addLanguages = async (codes: string[]) => {
    addingLanguage.value = true;
    try {
      const updatedLangs = [...new Set([...(project.value.languages || []), ...codes])];
      await projectService.update(projectId, { languages: updatedLangs });
      await fetchProjectData();
      notifications.success('Languages updated');
    } catch (err) {
      notifications.error('Failed to update languages');
    } finally {
      addingLanguage.value = false;
    }
  };

  const removeLanguage = (lang: string) => {
    triggerConfirm({
      title: 'Remove Language',
      message: `Remove ${lang}?`,
      onConfirm: async () => {
        const langs = project.value.languages.filter((l: string) => l !== lang);
        await projectService.update(projectId, { languages: langs });
        notifications.success(`Language ${lang.toUpperCase()} removed`);
        fetchProjectData();
      }
    });
  };

  const addEnvironment = (name: string) => {
    triggerConfirm({
      title: 'Create Environment?',
      message: `Confirm adding "${name}" to your project environments?`,
      confirmText: 'Create Stage',
      type: 'info',
      onConfirm: async () => {
        creatingEnvironment.value = true;
        try {
          await projectService.addEnvironment(projectId, name);
          notifications.success(`Environment "${name}" created successfully`);
          await fetchProjectData();
        } catch (err: any) {
          notifications.error(err.response?.data?.message || 'Failed to create environment');
        } finally {
          creatingEnvironment.value = false;
        }
      }
    });
  };

  const deleteEnvironment = (name: string) => {
    triggerConfirm({
      title: 'Delete Environment?',
      message: `Are you sure you want to delete "${name}"? All associated SDK Keys will be revoked. This action cannot be undone.`,
      confirmText: 'Delete Permanently',
      type: 'danger',
      onConfirm: async () => {
        try {
          await projectService.removeEnvironment(projectId, name);
          notifications.success(`Environment "${name}" removed`);
          await fetchProjectData();
        } catch (err: any) {
          notifications.error(err.response?.data?.message || 'Failed to delete environment');
        }
      }
    });
  };

  const toggleEnvironmentRestriction = (name: string, restrict: boolean) => {
    const title = restrict 
      ? `Restrict "${name}" Environment?` 
      : `Remove Restriction on "${name}"?`;
      
    const message = restrict
      ? `Enabling restriction adds a strong governance layer to the "${name}" stage. Only project Admins and Owners will be able to directly add, edit, or remove translations. Contributions from Editors will enter a "Pending Approval" state and will require explicit administrator approval before they are published.`
      : `Removing restriction on "${name}" permits Editors to add, edit, or remove translations directly without requiring any administrator approval.`;

    triggerConfirm({
      title,
      message,
      confirmText: restrict ? 'Enable Restriction' : 'Remove Restriction',
      type: restrict ? 'warning' : 'danger',
      onConfirm: async () => {
        try {
          await projectService.toggleEnvironmentRestriction(projectId, name, restrict);
          notifications.success(`Environment "${name}" is now ${restrict ? 'restricted' : 'unrestricted'}`);
          await fetchProjectData();
        } catch (err: any) {
          notifications.error(err.response?.data?.message || 'Failed to update environment restriction');
        }
      }
    });
  };

  const updateMemberRole = async ({ memberId, newRole }: { memberId: string, newRole: string }) => {
    try {
      await projectService.updateMemberRole(projectId, memberId, newRole as any);
      await fetchProjectData();
      notifications.success('Member role updated successfully');
    } catch (err) {
      notifications.error('Failed to update member role');
    }
  };

  const removeMember = ({ memberId, email }: { memberId: string, email: string }) => {
    triggerConfirm({
      title: 'Remove Member?',
      message: `Are you sure you want to remove ${email} from the project?`,
      onConfirm: async () => {
        try {
          await projectService.removeMember(projectId, memberId);
          await fetchProjectData();
          notifications.success('Member removed from project');
        } catch (err) {
          notifications.error('Failed to remove member');
        }
      }
    });
  };

  const generateNewKey = async (environment: string = 'DEVELOPMENT') => {
    generatingKey.value = true;
    try {
      const { data } = await projectService.generateKey(projectId, {
        environment,
        name: `${environment} Key`,
        permission: 'READ_ONLY'
      });
      newKeyRaw.value = data.rawKey;
      showNewKeyModal.value = true;
      await fetchProjectData();
      notifications.success(`${environment} SDK Key provisioned successfully`);
    } catch (err: any) {
      notifications.error(err.response?.data?.message || 'Failed to generate key');
    } finally {
      generatingKey.value = false;
    }
  };

  const deleteApiKey = (keyId: string) => {
    triggerConfirm({
      title: 'Delete SDK Key?',
      message: 'This will immediately revoke access for any applications using this key. This action cannot be undone.',
      onConfirm: async () => {
        try {
          await projectService.deleteKey(projectId, keyId);
          await fetchProjectData();
          notifications.success('SDK Key deleted successfully');
        } catch (err) {
          notifications.error('Failed to delete SDK Key');
        }
      }
    });
  };

  const rotateApiKey = (keyId: string) => {
    triggerConfirm({
      title: 'Rotate SDK Key?',
      message: 'A new key will be generated and the old one will be deleted. Ensure you update your applications with the new key.',
      type: 'warning',
      onConfirm: async () => {
        try {
          const { data } = await projectService.rotateKey(projectId, keyId);
          newKeyRaw.value = data.rawKey;
          showNewKeyModal.value = true;
          await fetchProjectData();
          notifications.success('SDK Key rotated successfully');
        } catch (err) {
          notifications.error('Failed to rotate SDK Key');
        }
      }
    });
  };

  return {
    project,
    keys,
    members,
    loadingProject,
    addingLanguage,
    invitingMember,
    creatingEnvironment,
    generatingKey,
    newKeyRaw,
    showNewKeyModal,
    fetchProjectData,
    inviteMember,
    addLanguages,
    removeLanguage,
    addEnvironment,
    deleteEnvironment,
    toggleEnvironmentRestriction,
    updateMemberRole,
    removeMember,
    generateNewKey,
    deleteApiKey,
    rotateApiKey,
  };
};
