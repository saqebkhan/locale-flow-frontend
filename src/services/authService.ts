/**
 * Auth API Service
 *
 * Thin wrapper around the Axios `api` instance for all authentication endpoints.
 */

import api from '../utils/api';
import type { AuthUser, MessageResponse } from '../types';

export const authService = {
  /**
   * Login with username and password.
   * POST /auth/login
   */
  login: (username: string, password: string) =>
    api.post<AuthUser>('/auth/login', { username, password }),

  /**
   * Register a new user account.
   * POST /auth/register
   */
  register: (email: string, password: string, username: string) =>
    api.post<MessageResponse>('/auth/register', { email, password, username }),

  /**
   * Verify an email address using a token from the verification email.
   * GET /auth/verify-email?token=X
   */
  verifyEmail: (token: string) =>
    api.get<MessageResponse>(`/auth/verify-email?token=${token}`),

  /**
   * Request a password reset email.
   * POST /auth/forgot-password
   */
  forgotPassword: (email: string) =>
    api.post<MessageResponse>('/auth/forgot-password', { email }),

  /**
   * Reset password using a token from the reset email.
   * POST /auth/reset-password
   */
  resetPassword: (token: string, password: string) =>
    api.post<MessageResponse>('/auth/reset-password', { token, password }),

  /**
   * Get current authenticated user profile.
   * GET /auth/me
   */
  getCurrentUser: () =>
    api.get<AuthUser>('/auth/me'),

  /**
   * Submit company onboarding settings.
   * POST /auth/onboard
   */
  onboard: (payload: { companyName: string; companyLogo: string; companyTeamSize: string }) =>
    api.post<AuthUser>('/auth/onboard', payload),
};
