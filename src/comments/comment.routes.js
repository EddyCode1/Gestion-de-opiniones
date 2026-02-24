import { Router } from 'express';
import {
  createComment,
  getCommentsByPublicacion,
  getCommentById,
  updateComment,
  deleteComment,
} from './comment.controller.js';
import { validateJWT } from '../../middlewares/validate-JWT.js';
import {
  validateCreateComment,
  validateUpdateComment,
  validateCommentId,
  validateGetCommentsByPublicacion,
} from '../../middlewares/comment-validation.js';
import { handleValidationErrors } from '../../middlewares/validation.js';

const router = Router();

router.post(
  '/',
  validateJWT,
  validateCreateComment,
  handleValidationErrors,
  createComment
);

router.get(
  '/publicacion/:publicacionId',
  validateGetCommentsByPublicacion,
  handleValidationErrors,
  getCommentsByPublicacion
);

router.get('/:id', validateCommentId, handleValidationErrors, getCommentById);

router.put(
  '/:id',
  validateJWT,
  validateUpdateComment,
  handleValidationErrors,
  updateComment
);

router.delete('/:id', validateJWT, validateCommentId, handleValidationErrors, deleteComment);

export default router;