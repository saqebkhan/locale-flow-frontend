/**
 * Frontend Type Definitions
 *
 * These interfaces mirror the backend Mongoose model shapes as returned by the API.
 * They describe JSON response objects (not Mongoose Documents), so ObjectId fields
 * are typed as `string` (MongoDB serialises them to strings in JSON).
 *
 * Keep in sync with: backend/src/models/
 */

import type {
  ROLES,
  TRANSLATION_STATUS,
  REQUEST_ACTIONS,
  INVITATION_STATUS,
  API_KEY_STATUS,
  API_KEY_PERMISSIONS,
  THEMES,
  NOTIFICATION_TYPES,
} from '../constants';

// ---------------------------------------------------------------------------
// Constant-derived union types (single source of truth via constants registry)
// ---------------------------------------------------------------------------

export type Role = typeof ROLES[keyof typeof ROLES];
export type TranslationStatus = typeof TRANSLATION_STATUS[keyof typeof TRANSLATION_STATUS];
export type RequestAction = typeof REQUEST_ACTIONS[keyof typeof REQUEST_ACTIONS];
export type InvitationStatus = typeof INVITATION_STATUS[keyof typeof INVITATION_STATUS];
export type ApiKeyStatusValue = typeof API_KEY_STATUS[keyof typeof API_KEY_STATUS];
export type ApiKeyPermissionValue = typeof API_KEY_PERMISSIONS[keyof typeof API_KEY_PERMISSIONS];
export type Theme = typeof THEMES[keyof typeof THEMES];
export type NotificationType = typeof NOTIFICATION_TYPES[keyof typeof NOTIFICATION_TYPES];

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

/** Shape returned by POST /auth/login */
export interface AuthUser {
  _id: string;
  email: string;
  username: string;
  /** System-level role (ADMIN | USER) — not the project role */
  role: string;
  token: string;
  companyName?: string;
  companyLogo?: string;
  companyTeamSize?: string;
  hasOnboarded?: boolean;
}

// ---------------------------------------------------------------------------
// Project
// ---------------------------------------------------------------------------

/** Shape returned by GET /projects and GET /projects/:id */
export interface Project {
  _id: string;
  name: string;
  description?: string;
  defaultLanguage: string;
  languages: string[];
  environments: string[];
  restrictedEnvironments: string[];
  /** Serialised ObjectId of the owning user */
  owner: string;
  createdAt: string;
  updatedAt: string;
}

/** Shape returned by POST /projects */
export interface CreateProjectResponse {
  project: Project;
  initialApiKey: string;
}

// ---------------------------------------------------------------------------
// Project Member
// ---------------------------------------------------------------------------

/** Populated userId sub-document returned by GET /projects/:id/members */
export interface MemberUser {
  _id: string;
  email: string;
  username: string;
}

/** Shape returned by GET /projects/:id/members */
export interface ProjectMember {
  _id: string;
  projectId: string;
  userId: MemberUser;
  role: Role;
  createdAt: string;
  updatedAt: string;
}

// ---------------------------------------------------------------------------
// Translation
// ---------------------------------------------------------------------------

/** Populated requestedBy sub-document returned on translation responses */
export interface TranslationRequestedBy {
  _id: string;
  username: string;
  email: string;
}

/** Shape returned by translation CRUD endpoints */
export interface Translation {
  _id: string;
  projectId: string;
  language: string;
  namespace: string;
  key: string;
  value: string;
  environment: string;
  status: TranslationStatus;
  isArchived: boolean;
  createdBy?: string;
  updatedBy?: string;
  requestedBy?: TranslationRequestedBy;
  requestedAction?: RequestAction;
  previousValue?: string;
  createdAt: string;
  updatedAt: string;
}

/** Payload for creating a new translation */
export interface CreateTranslationPayload {
  projectId: string;
  language: string;
  namespace: string;
  key: string;
  value: string;
  environment?: string;
  status?: TranslationStatus;
}

/** Payload for updating a translation value */
export interface UpdateTranslationPayload {
  value: string;
  status?: TranslationStatus;
}

/** Response from getProjectPendingStats */
export interface PendingStatsResponse {
  total: number;
  byEnvironment: Record<string, number>;
}

// ---------------------------------------------------------------------------
// API Keys
// ---------------------------------------------------------------------------

/**
 * Shape returned by GET /projects/:id/keys.
 * The `key` field is the decrypted raw key string (only present if status is ACTIVE).
 * The `encryptedKey` field is stripped by the controller before responding.
 */
export interface ApiKeyEntry {
  _id?: string;
  environment: string;
  name?: string;
  permission?: ApiKeyPermissionValue;
  status: ApiKeyStatusValue;
  /** Decrypted raw key — present only when status is ACTIVE and user is privileged */
  key?: string;
  lastUsedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

/** Response from POST /projects/:id/keys and POST /projects/:id/keys/:keyId/rotate */
export interface ApiKeyCreateResponse {
  rawKey: string;
  apiKey: {
    _id: string;
    projectId: string;
    name: string;
    environment: string;
    permission: ApiKeyPermissionValue;
  };
}

// ---------------------------------------------------------------------------
// Invitation
// ---------------------------------------------------------------------------

export interface Invitation {
  _id: string;
  projectId: string | Project; // populated on getInvitation
  email: string;
  role: Role;
  invitedBy: string;
  status: InvitationStatus;
  token: string;
  createdAt: string;
  updatedAt: string;
}

// ---------------------------------------------------------------------------
// Notification (frontend-only)
// ---------------------------------------------------------------------------

export interface NotificationItem {
  id: string;
  type: NotificationType;
  message: string;
  duration?: number;
  undoLabel?: string;
  onUndo?: () => void | Promise<void>;
}

// ---------------------------------------------------------------------------
// Generic API response shapes
// ---------------------------------------------------------------------------

export interface MessageResponse {
  message: string;
}

export interface BulkUploadResponse {
  message: string;
  count: number;
  skippedCount: number;
  status: TranslationStatus;
}
