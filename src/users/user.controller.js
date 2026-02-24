import { asyncHandler } from '../../middlewares/server-genericError-handler.js';
import { validateJWT } from '../../middlewares/validate-JWT.js';
import { findUserById } from '../../helpers/user-db.js';
import {
  getUserRoleNames,
  getUsersByRole as repoGetUsersByRole,
  setUserSingleRole,
} from '../../helpers/role-db.js';
import { ALLOWED_ROLES, ADMIN_ROLE } from '../../helpers/role-constants.js';
import { buildUserResponse } from '../../utils/user-helpers.js';
import { sequelize } from '../../configs/db.js';
import {
  updateUserProfileHelper,
  getUserProfileHelper,
} from '../../helpers/profile-operations.js';

const ensureAdmin = async (req) => {
  const currentUserId = req.userId;
  if (!currentUserId) return false;

  const roles =
    req.user?.UserRoles?.map((ur) => ur.Role?.Name).filter(Boolean) ??
    (await getUserRoleNames(currentUserId));

  return roles.includes(ADMIN_ROLE);
};

export const updateUserRole = [
  validateJWT,
  asyncHandler(async (req, res) => {
    if (!(await ensureAdmin(req))) {
      return res
        .status(403)
        .json({ success: false, message: 'Access denied for this action' });
    }

    const { userId } = req.params;
    const { roleName } = req.body || {};

    const normalized = (roleName || '').trim().toUpperCase();

    if (!ALLOWED_ROLES.includes(normalized)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role provided',
      });
    }

    const user = await findUserById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: 'Target user does not exist' });
    }

    const { updatedUser } = await setUserSingleRole(
      user,
      normalized,
      sequelize
    );

    return res.status(200).json(buildUserResponse(updatedUser));
  }),
];

export const getUserRoles = [
  validateJWT,
  asyncHandler(async (req, res) => {
    const { userId } = req.params;

    const roles = await getUserRoleNames(userId);

    return res.status(200).json(roles);
  }),
];

export const getUsersByRole = [
  validateJWT,
  asyncHandler(async (req, res) => {
    if (!(await ensureAdmin(req))) {
      return res
        .status(403)
        .json({ success: false, message: 'You are not authorized' });
    }

    const { roleName } = req.params;

    const normalized = (roleName || '').trim().toUpperCase();

    if (!ALLOWED_ROLES.includes(normalized)) {
      return res.status(400).json({
        success: false,
        message: 'Role value is not permitted',
      });
    }

    const users = await repoGetUsersByRole(normalized);

    const payload = users.map(buildUserResponse);

    return res.status(200).json(payload);
  }),
];

export const getProfile = [
  validateJWT,
  asyncHandler(async (req, res) => {
    try {
      const userId = req.userId;

      const userProfile = await getUserProfileHelper(userId);

      return res.status(200).json({
        success: true,
        message: 'User information retrieved',
        data: userProfile,
      });
    } catch (error) {
      console.error('Profile retrieval failed:', error);
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || 'Unable to load profile data',
      });
    }
  }),
];

export const updateProfile = [
  validateJWT,
  asyncHandler(async (req, res) => {
    try {
      const userId = req.userId;
      const updateData = req.body;

      const updatedProfile = await updateUserProfileHelper(
        userId,
        updateData
      );

      return res.status(200).json({
        success: true,
        message: 'User data updated successfully',
        data: updatedProfile,
      });
    } catch (error) {
      console.error('Profile update failed:', error);

      let statusCode = 400;
      if (error.message.includes('no encontrado')) {
        statusCode = 404;
      } else if (error.message.includes('ya está en uso')) {
        statusCode = 409;
      }

      return res.status(statusCode).json({
        success: false,
        message: error.message || 'Could not update profile data',
      });
    }
  }),
];