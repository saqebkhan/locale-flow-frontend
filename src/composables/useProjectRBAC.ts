import { computed } from 'vue';
import { useAuthStore } from '../stores/auth';
import { ROLES } from '../constants';

/**
 * Composable for project-level Role Based Access Control (RBAC).
 * Centralizes the computation of permission flags (isAdmin, isEditor, etc.)
 * based on the current user's role in the active project.
 */
export const useProjectRBAC = () => {
  const auth = useAuthStore();

  const isViewer = computed(() => auth.currentProjectRole === ROLES.VIEWER);
  const isEditor = computed(() => auth.currentProjectRole === ROLES.EDITOR);
  const isAdmin = computed(() => 
    auth.currentProjectRole === ROLES.ADMIN || 
    auth.currentProjectRole === ROLES.OWNER
  );

  return {
    isViewer,
    isEditor,
    isAdmin,
  };
};
