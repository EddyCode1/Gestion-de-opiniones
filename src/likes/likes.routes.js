import { Router } from 'express';
import {
  likePublicacion,
  unlikePublicacion,
  getLikesByPublicacion,
} from './likes.controller.js';
import { validateJWT } from '../../middlewares/validate-JWT.js';
import { handleValidationErrors } from '../../middlewares/validation.js';

const router = Router();

router.post('/:id', validateJWT, handleValidationErrors, likePublicacion);
router.delete('/:id', validateJWT, handleValidationErrors, unlikePublicacion);
router.get('/:id', handleValidationErrors, getLikesByPublicacion);

export default router;