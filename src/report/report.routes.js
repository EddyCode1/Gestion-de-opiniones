import { Router } from 'express';
import {
  createReport,
  getReports,
  reviewReport,
} from './report.controller.js';
import { validateJWT } from '../../middlewares/validate-JWT.js';
import { handleValidationErrors } from '../../middlewares/validation.js';
import {
  validateCreateReport,
  validateReportId,
} from '../../middlewares/report-validation.js';

const router = Router();

router.post('/', validateJWT, validateCreateReport, handleValidationErrors, createReport);
router.get('/', validateJWT, handleValidationErrors, getReports);
router.put('/:id/revisar', validateJWT, validateReportId, handleValidationErrors, reviewReport);

export default router;