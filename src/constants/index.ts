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
  ACCEPT_INVITATION: 'AcceptInvitation',
  VERIFY_EMAIL: 'VerifyEmail',
  FORGOT_PASSWORD: 'ForgotPassword',
  RESET_PASSWORD: 'ResetPassword',
} as const;
