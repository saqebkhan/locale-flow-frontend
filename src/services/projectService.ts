/**
 * Project API Service
 *
 * Thin wrapper around the Axios `api` instance for all project-related
 * endpoints — includes project CRUD, member management, environment
 * management, and API key operations.
 */

import api from '../utils/api';
import type {
  Project,
  CreateProjectResponse,
  ProjectMember,
  ApiKeyEntry,
  ApiKeyCreateResponse,
  MessageResponse,
  Role,
} from '../types';

export interface InviteMemberPayload {
  email: string;
  role: Role;
}

export interface GenerateKeyPayload {
  environment: string;
  name: string;
  permission?: string;
}

export const projectService = {
  // ---------------------------------------------------------------------------
  // Project CRUD
  // ---------------------------------------------------------------------------

  /**
   * Fetch all projects the current user is a member of.
   * GET /projects
   */
  getAll: () =>
    api.get<Project[]>('/projects'),

  /**
   * Get a single project by ID.
   * GET /projects/:id
   */
  getById: (projectId: string) =>
    api.get<Project>(`/projects/${projectId}`),

  /**
   * Create a new project.
   * POST /projects
   */
  create: (name: string, description: string, defaultLanguage: string) =>
    api.post<CreateProjectResponse>('/projects', { name, description, defaultLanguage }),

  /**
   * Update project settings (e.g. languages array).
   * PUT /projects/:id
   */
  update: (projectId: string, payload: Partial<Pick<Project, 'name' | 'description' | 'languages'>>) =>
    api.put<Project>(`/projects/${projectId}`, payload),

  // ---------------------------------------------------------------------------
  // Member Management
  // ---------------------------------------------------------------------------

  /**
   * Get all members of a project (populated with user email/name).
   * GET /projects/:id/members
   */
  getMembers: (projectId: string) =>
    api.get<ProjectMember[]>(`/projects/${projectId}/members`),

  /**
   * Invite a new member to a project via email.
   * POST /projects/:id/invite
   */
  inviteMember: (projectId: string, payload: InviteMemberPayload) =>
    api.post<MessageResponse>(`/projects/${projectId}/invite`, payload),

  /**
   * Update an existing member's role.
   * PUT /projects/:id/members/:memberId
   */
  updateMemberRole: (projectId: string, memberId: string, role: Role) =>
    api.put<ProjectMember>(`/projects/${projectId}/members/${memberId}`, { role }),

  /**
   * Remove a member from a project.
   * DELETE /projects/:id/members/:memberId
   */
  removeMember: (projectId: string, memberId: string) =>
    api.delete<MessageResponse>(`/projects/${projectId}/members/${memberId}`),

  // ---------------------------------------------------------------------------
  // Environment Management
  // ---------------------------------------------------------------------------

  /**
   * Add a new environment to a project.
   * POST /projects/:id/environments
   */
  addEnvironment: (projectId: string, name: string) =>
    api.post<string[]>(`/projects/${projectId}/environments`, { name }),

  /**
   * Remove an environment from a project.
   * DELETE /projects/:id/environments/:name
   */
  removeEnvironment: (projectId: string, name: string) =>
    api.delete<MessageResponse>(`/projects/${projectId}/environments/${name}`),

  /**
   * Toggle the "restricted" flag on an environment.
   * PUT /projects/:id/environments/:name/restrict
   */
  toggleEnvironmentRestriction: (projectId: string, name: string, restrict: boolean) =>
    api.put<{ restrictedEnvironments: string[] }>(
      `/projects/${projectId}/environments/${name}/restrict`,
      { restrict }
    ),

  // ---------------------------------------------------------------------------
  // API Key Management
  // ---------------------------------------------------------------------------

  /**
   * Get API keys for all environments in a project.
   * GET /projects/:id/keys
   */
  getKeys: (projectId: string) =>
    api.get<ApiKeyEntry[]>(`/projects/${projectId}/keys`),

  /**
   * Generate a new API key for an environment.
   * POST /projects/:id/keys
   */
  generateKey: (projectId: string, payload: GenerateKeyPayload) =>
    api.post<ApiKeyCreateResponse>(`/projects/${projectId}/keys`, payload),

  /**
   * Delete an API key.
   * DELETE /projects/:id/keys/:keyId
   */
  deleteKey: (projectId: string, keyId: string) =>
    api.delete<MessageResponse>(`/projects/${projectId}/keys/${keyId}`),

  /**
   * Rotate (regenerate) an existing API key.
   * POST /projects/:id/keys/:keyId/rotate
   */
  rotateKey: (projectId: string, keyId: string) =>
    api.post<ApiKeyCreateResponse>(`/projects/${projectId}/keys/${keyId}/rotate`),

  // ---------------------------------------------------------------------------
  // Invitations (public endpoints — no auth required)
  // ---------------------------------------------------------------------------

  /**
   * Get invitation details by token (for the AcceptInvitation page).
   * GET /invitations/:token
   */
  getInvitation: (token: string) =>
    api.get(`/invitations/${token}`),

  /**
   * Accept an invitation as an existing user.
   * POST /projects/invitations/:token/accept
   */
  acceptInvitation: (token: string) =>
    api.post(`/projects/invitations/${token}/accept`),

  /**
   * Join a project via invitation as a new user.
   * POST /invitations/:token/join
   */
  joinByInvitation: (token: string, username: string, password: string) =>
    api.post(`/invitations/${token}/join`, { username, password }),

  /**
   * Get all missing keys (gaps) reported by the SDK for this project.
   * GET /projects/:id/missing-keys
   */
  getMissingKeys: (projectId: string) =>
    api.get<any[]>(`/projects/${projectId}/missing-keys`),

  /**
   * Get all content gaps (existing keys missing translations in some languages).
   * GET /projects/:id/content-gaps
   */
  getContentGaps: (projectId: string) =>
    api.get<any[]>(`/projects/${projectId}/content-gaps`),
};
