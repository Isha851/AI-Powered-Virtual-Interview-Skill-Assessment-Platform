// ============================================
// auth.service.js - Authentication Service
// ============================================
// Contains the business logic for:
//   - Email/password registration and login
//   - Getting user profile
// Reference: bcrypt.hash(), bcrypt.compare() - reference-backend.md
// ============================================

import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import User from '../models/User.model.js';
import { generateToken } from '../utils/jwt.utils.js';

export const createOAuthState = () => {
  const nonce = crypto.randomBytes(24).toString('base64url');
  const signature = crypto
    .createHmac('sha256', process.env.JWT_SECRET)
    .update(nonce)
    .digest('base64url');
  return `${nonce}.${signature}`;
};

export const verifyOAuthState = (state) => {
  if (typeof state !== 'string' || !state.includes('.')) return false;

  const [nonce, signature] = state.split('.', 2);
  if (!nonce || !signature) return false;

  const expected = crypto
    .createHmac('sha256', process.env.JWT_SECRET)
    .update(nonce)
    .digest('base64url');

  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  return (
    signatureBuffer.length === expectedBuffer.length &&
    crypto.timingSafeEqual(signatureBuffer, expectedBuffer)
  );
};

export const githubLogin = async (code) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;
  const callbackUrl = process.env.GITHUB_CALLBACK_URL;

  if (!clientId || !clientSecret || !callbackUrl) {
    const error = new Error('GitHub OAuth is not configured.');
    error.statusCode = 500;
    throw error;
  }

  const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      redirect_uri: callbackUrl,
    }),
  });

  const tokenData = await tokenResponse.json();
  if (!tokenResponse.ok || tokenData.error || !tokenData.access_token) {
    const error = new Error(tokenData.error_description || 'GitHub authorization failed.');
    error.statusCode = 401;
    throw error;
  }

  const githubHeaders = {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${tokenData.access_token}`,
    'X-GitHub-Api-Version': '2022-11-28',
  };

  const [profileResponse, emailsResponse] = await Promise.all([
    fetch('https://api.github.com/user', { headers: githubHeaders }),
    fetch('https://api.github.com/user/emails', { headers: githubHeaders }),
  ]);

  if (!profileResponse.ok) {
    const error = new Error('Unable to get your GitHub profile.');
    error.statusCode = 502;
    throw error;
  }

  const profile = await profileResponse.json();
  let email = null;

  if (emailsResponse.ok) {
    const emails = await emailsResponse.json();
    email =
      emails.find((item) => item.primary && item.verified)?.email ||
      emails.find((item) => item.verified)?.email ||
      null;
  }

  email = email || profile.email;
  if (!email) {
    const error = new Error('GitHub did not provide a verified email address.');
    error.statusCode = 400;
    throw error;
  }

  const normalizedEmail = email.toLowerCase().trim();
  let user = await User.findOne({
    $or: [{ githubId: String(profile.id) }, { email: normalizedEmail }],
  });

  if (user) {
    user.githubId = String(profile.id);
    user.picture = profile.avatar_url || user.picture;
    if (!user.name) user.name = profile.name || profile.login;
  } else {
    user = new User({
      githubId: String(profile.id),
      email: normalizedEmail,
      name: profile.name || profile.login || 'GitHub User',
      picture: profile.avatar_url || '',
    });
  }

  user.lastLogin = new Date();
  await user.save();

  const token = generateToken(user);
  return {
    token,
    user: { id: user._id, email: user.email, name: user.name, picture: user.picture },
  };
};

/**
 * Register a new user with email and password.
 */
export const register = async (name, email, password) => {
  // Check if email already exists
  const existing = await User.findOne({ email });
  if (existing) {
    const error = new Error('Email already registered.');
    error.statusCode = 409;
    throw error;
  }

  // Hash the password with bcrypt (10 salt rounds)
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create the user in the database
  const user = await User.create({ name, email, password: hashedPassword });

  // Generate a JWT token
  const token = generateToken(user);

  return {
    token,
    user: { id: user._id, email: user.email, name: user.name },
  };
};

/**
 * Login a user with email and password.
 */
export const emailLogin = async (email, password) => {
  // Find user by email
  const user = await User.findOne({ email });
  if (!user || !user.password) {
    const error = new Error('Invalid email or password.');
    error.statusCode = 401;
    throw error;
  }

  // Compare the provided password with the stored hash
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const error = new Error('Invalid email or password.');
    error.statusCode = 401;
    throw error;
  }

  // Update last login time
  user.lastLogin = new Date();
  await user.save();

  // Generate a JWT token
  const token = generateToken(user);

  return {
    token,
    user: { id: user._id, email: user.email, name: user.name },
  };
};

/**
 * Get a user's profile by their ID.
 */
export const getUserProfile = async (userId) => {
  const user = await User.findById(userId).select('-__v -password');

  if (!user) {
    throw new Error('User not found');
  }

  return {
    id: user._id,
    email: user.email,
    name: user.name,
    picture: user.picture,
    createdAt: user.createdAt,
    lastLogin: user.lastLogin,
  };
};
