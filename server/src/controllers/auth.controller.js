// ============================================
// auth.controller.js - Auth Controller
// ============================================
// Handles HTTP requests for authentication.
// Flow: Route → Controller → Service → Database
// Reference: req.body, res.json(), res.status() - reference-backend.md
// ============================================

import * as authService from '../services/auth.service.js';

/**
 * POST /api/auth/register
 * Register with email and password.
 */
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
    }

    const result = await authService.register(name, email, password);
    return res.status(201).json({ success: true, data: result });
  } catch (error) {
    if (error.statusCode) return res.status(error.statusCode).json({ success: false, message: error.message });
    next(error);
  }
};

/**
 * POST /api/auth/login
 * Login with email and password.
 */
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const result = await authService.emailLogin(email, password);
    return res.json({ success: true, data: result });
  } catch (error) {
    if (error.statusCode) return res.status(error.statusCode).json({ success: false, message: error.message });
    next(error);
  }
};

/**
 * GET /api/auth/me
 * Get the current logged-in user's profile.
 */
export const getMe = async (req, res, next) => {
  try {
    const user = await authService.getUserProfile(req.user._id);
    return res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/logout
 * Logout user (frontend deletes the token).
 */
export const logout = (req, res) => {
  return res.json({ success: true, data: { message: 'Logged out successfully' } });
};

/**
 * Start GitHub OAuth and redirect the user to GitHub.
 */
export const githubAuth = (req, res) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const callbackUrl = process.env.GITHUB_CALLBACK_URL;

  if (!clientId || !callbackUrl) {
    return res.status(500).json({
      success: false,
      message: 'GitHub OAuth is not configured.',
    });
  }

  const state = authService.createOAuthState();
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: callbackUrl,
    scope: 'read:user user:email',
    state,
  });

  return res.redirect(`https://github.com/login/oauth/authorize?${params}`);
};

/**
 * Handle GitHub OAuth callback and redirect back to the client.
 */
export const githubCallback = async (req, res, next) => {
  try {
    const { code, state, error } = req.query;

    if (error) {
      return res.status(400).json({ success: false, message: `GitHub login failed: ${error}` });
    }
    if (!code || !state) {
      return res.status(400).json({ success: false, message: 'GitHub OAuth code or state is missing.' });
    }
    if (!authService.verifyOAuthState(state)) {
      return res.status(400).json({ success: false, message: 'Invalid OAuth state.' });
    }

    const result = await authService.githubLogin(code);
    const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
    const redirectUrl = new URL('/login', clientUrl);
    redirectUrl.searchParams.set('githubToken', result.token);

    return res.redirect(redirectUrl.toString());
  } catch (error) {
    next(error);
  }
};
