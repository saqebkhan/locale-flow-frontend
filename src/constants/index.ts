export const ROLES = {
  OWNER: 'OWNER',
  ADMIN: 'ADMIN',
  EDITOR: 'EDITOR',
  VIEWER: 'VIEWER'
} as const;

export const TRANSLATION_STATUS = {
  DRAFT: 'DRAFT',
  AI_SUGGESTED: 'AI_SUGGESTED',
  PENDING_APPROVAL: 'PENDING_APPROVAL',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED'
} as const;

export const REQUEST_ACTIONS = {
  CREATE: 'CREATE',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE'
} as const;

export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system'
} as const;

export const ENVIRONMENTS = {
  DEVELOPMENT: 'DEVELOPMENT'
} as const;

export const BUTTON_VARIANTS = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  DANGER: 'danger',
  GHOST: 'ghost'
} as const;

export const BUTTON_SIZES = {
  SM: 'sm',
  MD: 'md',
  LG: 'lg'
} as const;

export const BUTTON_TYPES = {
  BUTTON: 'button',
  SUBMIT: 'submit',
  RESET: 'reset'
} as const;

export const DEFAULT_LANGUAGE = 'en';
export const DEFAULT_NAMESPACE = 'common';

export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
} as const;

export const INVITATION_STATUS = {
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED',
  REJECTED: 'REJECTED'
} as const;

export const API_KEY_STATUS = {
  EMPTY: 'EMPTY',
  RESTRICTED: 'RESTRICTED',
  ACTIVE: 'ACTIVE'
} as const;

export const API_KEY_PERMISSIONS = {
  READ_ONLY: 'READ_ONLY',
  ADMIN: 'ADMIN'
} as const;

export const ROUTE_NAMES = {
  LANDING: 'Landing',
  LOGIN: 'Login',
  REGISTER: 'Register',
  DASHBOARD: 'Dashboard',
  PROJECT_DETAIL: 'ProjectDetail',
  SDK_DEMO: 'SDKDemo',
  GUIDE: 'Guide',
  HOW_IT_WORKS: 'HowItWorks',
  PRICING: 'Pricing',
  FEATURES: 'Features',
  AI_LOCALIZATION: 'AiLocalization',
  PRIVACY: 'PrivacyPolicy',
  TERMS: 'TermsOfService',
  COOKIE_POLICY: 'CookiePolicy',
  SECURITY: 'SecurityPolicy',
  COMPARE: 'Compare',
  API_REFERENCE: 'ApiReference',
  CLI_TOOL: 'CliTool',
  ACCEPT_INVITATION: 'AcceptInvitation',
  VERIFY_EMAIL: 'VerifyEmail',
  FORGOT_PASSWORD: 'ForgotPassword',
  RESET_PASSWORD: 'ResetPassword',
  ADMIN_LOGS: 'AdminLogs',
} as const;

export const AUDIT_CATEGORIES = {
  TRANSLATION: 'translation',
  AUTH: 'auth',
  PROJECT: 'project',
  AI: 'ai',
  IMPORT_EXPORT: 'import_export',
} as const;

export const AUDIT_SEVERITY = {
  INFO: 'info',
  WARNING: 'warning',
  ERROR: 'error',
} as const;

export const AUDIT_TYPES = {
  TRANSLATION_CREATE: 'translation_create',
  TRANSLATION_UPDATE: 'translation_update',
  TRANSLATION_APPROVE: 'translation_approve',
  TRANSLATION_REJECT: 'translation_reject',
  TRANSLATION_DELETE: 'translation_delete',
  KEY_RENAME: 'key_rename',
  KEY_DELETE: 'key_delete',
  BULK_UPLOAD: 'bulk_upload',
  AI_TRANSLATE: 'ai_translate',
  AUTH_LOGIN: 'auth_login',
  AUTH_REGISTER: 'auth_register',
  MEMBER_INVITE: 'member_invite',
  MEMBER_REMOVE: 'member_remove',
  LANGUAGE_ADD: 'language_add',
  LANGUAGE_REMOVE: 'language_remove',
  ENV_CREATE: 'env_create',
  ENV_DELETE: 'env_delete',
  API_FAILURE: 'api_failure',
} as const;
