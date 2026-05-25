/**
 * Translation API Service
 *
 * Thin wrapper around the Axios `api` instance for all translation-related
 * endpoints. All error handling, loading state management, and optimistic
 * updates remain in the Pinia stores — this layer is intentionally dumb.
 *
 * Pattern: services return the raw Axios response so callers can destructure
 * `{ data }` exactly as they did before, preserving identical behavior.
 */

import api from '../utils/api';
import type {
  Translation,
  CreateTranslationPayload,
  BulkUploadResponse,
  PendingStatsResponse,
  MessageResponse,
} from '../types';

export interface BulkUploadPayload {
  projectId: string;
  environment?: string;
  data: Record<string, Record<string, string>>;
  newLanguagesToRegister?: string[];
}


export interface RejectOptions {
  deleteRecord?: boolean;
}

export interface RenameKeyResponse {
  message: string;
  modifiedCount: number;
}

export interface DeleteKeyResponse {
  message: string;
  deletedCount?: number;
  requestedCount?: number;
}

export const translationService = {
  /**
   * Fetch all translations for a project in a specific environment.
   * GET /translations/project/:projectId?environment=X
   */
  getByProject: (projectId: string, environment: string) =>
    api.get<Translation[]>(`/translations/project/${projectId}?environment=${environment}`),

  /**
   * Create a new translation.
   * POST /translations
   */
  create: (payload: CreateTranslationPayload) =>
    api.post<Translation>('/translations', payload),

  /**
   * Update a translation's value (and optionally its status).
   * PUT /translations/:id
   */
  update: (id: string, value: string, status?: string) =>
    api.put<Translation>(`/translations/${id}`, { value, status }),

  /**
   * Soft-delete a translation (or submit a delete request in restricted envs).
   * Returns the updated Translation when a delete-request is submitted (200),
   * or no body (204) for a direct soft-delete.
   * DELETE /translations/:id
   */
  delete: (id: string) =>
    api.delete<Translation>(`/translations/${id}`),

  /**
   * Restore a soft-deleted translation (used by undo action).
   * POST /translations/:id/restore
   */
  restore: (id: string) =>
    api.post<MessageResponse>(`/translations/${id}/restore`),

  /**
   * Approve a pending translation.
   * POST /translations/:id/approve
   */
  approve: (id: string) =>
    api.post<Translation>(`/translations/${id}/approve`),

  /**
   * Reject a pending translation.
   * POST /translations/:id/reject
   */
  reject: (id: string, options: RejectOptions = {}) =>
    api.post<Translation>(`/translations/${id}/reject`, options),

  /**
   * Rename a key across all languages in an environment.
   * PUT /translations/project/:projectId/key/:oldKey?environment=X
   */
  renameKey: (projectId: string, oldKey: string, newKey: string, environment: string) =>
    api.put<RenameKeyResponse>(
      `/translations/project/${projectId}/key/${oldKey}?environment=${environment}`,
      { newKey }
    ),

  /**
   * Delete all translations for a specific key in an environment.
   * DELETE /translations/project/:projectId/key/:key?environment=X
   */
  deleteKey: (projectId: string, key: string, environment: string) =>
    api.delete<DeleteKeyResponse>(
      `/translations/project/${projectId}/key/${key}?environment=${environment}`
    ),

  /**
   * Bulk-upload translations from a JSON payload.
   * POST /translations/bulk-upload
   */
  bulkUpload: (payload: BulkUploadPayload) =>
    api.post<BulkUploadResponse>('/translations/bulk-upload', payload),

  /**
   * Get pending approval counts for a project, broken down by environment.
   * GET /translations/project/:projectId/pending-stats
   */
  getPendingStats: (projectId: string) =>
    api.get<PendingStatsResponse>(`/translations/project/${projectId}/pending-stats`),

  /**
   * Run AI translation on a text for multiple target languages.
   * POST /translations/ai-translate
   */
  aiTranslate: (text: string, targetLanguages: string[], sourceLanguage?: string) =>
    api.post<Record<string, string>>('/translations/ai-translate', {
      text,
      targetLanguages,
      sourceLanguage,
    }),

  /**
   * Get environments missing a specific key/namespace.
   */
  getKeyMissingEnvs: (projectId: string, key: string, namespace: string) =>
    api.get<string[]>(`/projects/${projectId}/key-missing-envs`, { params: { key, namespace } }),

  /**
   * Duplicate a key and its translations to another environment.
   */
  duplicateKey: (projectId: string, payload: { key: string, namespace: string, sourceEnv: string, targetEnv: string }) =>
    api.post<MessageResponse>(`/projects/${projectId}/duplicate-key`, payload),

  /**
   * Fetch audit history for a single translation entity.
   * GET /audit/translation/:id
   */
  getHistory: (entityId: string) =>
    api.get<{ logs: any[] }>(`/audit/translation/${entityId}`),

  /**
   * Fetch project-wide audit logs with cursor pagination and optional filters.
   * GET /audit/project/:projectId
   */
  getProjectLogs: (projectId: string, params: Record<string, any> = {}) =>
    api.get<{ logs: any[], hasMore: boolean, nextCursor: string | null }>(`/audit/project/${projectId}`, { params }),

  /**
   * Fetch system-wide audit logs (admin only).
   * GET /audit/app
   */
  getAppLogs: (params: Record<string, any> = {}) =>
    api.get<{ logs: any[], hasMore: boolean, nextCursor: string | null }>(`/audit/app`, { params }),
};
