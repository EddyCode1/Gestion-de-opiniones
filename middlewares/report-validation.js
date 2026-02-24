import { body, param } from 'express-validator';

// Validador para crear reporte
export const validateCreateReport = [
  body('tipo')
    .notEmpty()
    .withMessage('El tipo es requerido')
    .isIn(['PUBLICACION', 'COMENTARIO'])
    .withMessage('El tipo debe ser PUBLICACION o COMENTARIO'),
  body('objetivoId')
    .notEmpty()
    .withMessage('El ID del objetivo es requerido')
    .isMongoId()
    .withMessage('ID del objetivo inválido'),
  body('motivo')
    .trim()
    .notEmpty()
    .withMessage('El motivo es requerido')
    .isLength({ max: 200 })
    .withMessage('El motivo no puede exceder 200 caracteres'),
];

// Validador para revisar reporte (por ID)
export const validateReportId = [
  param('id')
    .isMongoId()
    .withMessage('ID de reporte inválido'),
];