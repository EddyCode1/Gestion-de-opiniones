import { body, param, query } from 'express-validator';

export const validateCreateComment = [
  body('publicacionId')
    .notEmpty()
    .withMessage('Debe enviarse el identificador de la publicación')
    .isMongoId()
    .withMessage('El identificador de la publicación no es válido'),
  body('content')
    .trim()
    .notEmpty()
    .withMessage('El texto del comentario es obligatorio')
    .isLength({ max: 500 })
    .withMessage('El comentario supera el tamaño permitido (500 caracteres)'),
];

export const validateUpdateComment = [
  param('id').isMongoId().withMessage('El identificador del comentario no es válido'),
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Debe incluirse contenido para actualizar')
    .isLength({ min: 1, max: 500 })
    .withMessage('El contenido debe tener entre 1 y 500 caracteres'),
];

export const validateCommentId = [
  param('id').isMongoId().withMessage('El ID proporcionado no corresponde a un comentario válido'),
];

export const validateGetCommentsByPublicacion = [
  param('publicacionId')
    .isMongoId()
    .withMessage('El ID de la publicación no tiene un formato correcto'),
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('El número de página debe ser mayor que cero'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('El valor del límite debe estar entre 1 y 100'),
];