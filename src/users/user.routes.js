import { Router } from 'express';
import {
  updateUserRole,
  getUserRoles,
  getUsersByRole,
  getProfile,
  updateProfile,
} from './user.controller.js';
import { validateUpdateProfile } from '../../middlewares/validation.js';

const router = Router();

router.get('/profile/me', ...getProfile);
router.put('/profile/me', validateUpdateProfile, ...updateProfile);
router.get('/:userId/roles', ...getUserRoles);
router.get('/by-role/:roleName', ...getUsersByRole);

export default router;
