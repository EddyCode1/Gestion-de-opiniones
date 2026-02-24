import { body, param, query } from 'express-validator';

export const validateCreateOpinion = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Debe indicarse un título')
    .isLength({ max: 150 })
    .withMessage('El título supera el máximo permitido (150 caracteres)'),
  body('category')
    .trim()
    .notEmpty()
    .withMessage('La categoría es obligatoria')
    .isLength({ max: 50 })
    .withMessage('La categoría no puede tener más de 50 caracteres'),
  body('content')
    .trim()
    .notEmpty()
    .withMessage('El texto de la publicación es obligatorio')
    .isLength({ max: 2000 })
    .withMessage('El contenido excede el límite de 2000 caracteres'),
];

export const validateUpdateOpinion = [
  param('id').isMongoId().withMessage('El identificador de la publicación no es válido'),
  body('title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 150 })
    .withMessage('El título debe contener entre 1 y 150 caracteres'),
  body('category')
    .optional()
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('La categoría debe tener entre 1 y 50 caracteres'),
  body('content')
    .optional()
    .trim()
    .isLength({ min: 1, max: 2000 })
    .withMessage('El contenido debe estar entre 1 y 2000 caracteres'),
];

export const validateOpinionId = [
  param('id').isMongoId().withMessage('El ID enviado no corresponde a una publicación válida'),
];

export const validateOpinionQuery = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('La página debe ser un valor mayor que cero'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('El límite debe estar dentro del rango permitido (1 a 100)'),
  query('category')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('La categoría no tiene un formato válido'),
  query('authorId')
    .optional()
    .isString()
    .withMessage('El identificador del autor no es válido'),
];