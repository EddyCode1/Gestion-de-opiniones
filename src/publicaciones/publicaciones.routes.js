import { Router } from 'express';
import {
  createPublicacion,
  getPublicaciones,
  getPublicacionById,
  updatePublicacion,
  deletePublicacion,
} from './publicaciones.controller.js';
import { validateJWT } from '../../middlewares/validate-JWT.js';
import {
  validateCreateOpinion,
  validateUpdateOpinion,
  validateOpinionId,
  validateOpinionQuery,
} from '../../middlewares/opinion-validation.js';
import { handleValidationErrors } from '../../middlewares/validation.js';

const router = Router();

router.post(
  '/',
  validateJWT,
  validateCreateOpinion,
  handleValidationErrors,
  createPublicacion
);

router.get('/', validateOpinionQuery, handleValidationErrors, getPublicaciones);

router.get('/:id', validateOpinionId, handleValidationErrors, getPublicacionById);

router.put(
  '/:id',
  validateJWT,
  validateUpdateOpinion,
  handleValidationErrors,
  updatePublicacion
);

router.delete(
  '/:id',
  validateJWT,
  validateOpinionId,
  handleValidationErrors,
  deletePublicacion
);

export default router;