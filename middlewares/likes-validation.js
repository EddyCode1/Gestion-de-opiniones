import { param } from 'express-validator';

// Validador para dar/quitar like a una publicación
export const validateLikePublicacion = [
  param('id')
    .isMongoId()
    .withMessage('ID de publicación inválido'),
];