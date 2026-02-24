import rateLimit from 'express-rate-limit';
import { config } from '../configs/config.js';

export const requestLimit = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.maxRequests,
  message: {
    success: false,
    message: 'Se ha superado el número permitido de solicitudes desde esta dirección IP.',
    retryAfter: Math.ceil(config.rateLimit.windowMs / 1000),
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      message:
        'Has realizado demasiadas solicitudes en poco tiempo. Vuelve a intentarlo más tarde.',
      retryAfter: Math.ceil(config.rateLimit.windowMs / 1000),
    });
  },
});

export const authRateLimit = rateLimit({
  windowMs: config.rateLimit.authWindowMs,
  max: config.rateLimit.authMaxRequests,
  message: {
    success: false,
    message:
      'Se ha alcanzado el límite de intentos de autenticación permitidos.',
    retryAfter: Math.ceil(config.rateLimit.authWindowMs / 1000),
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    console.log(`Auth limit reached for IP: ${req.ip} on ${req.path}`);
    res.status(429).json({
      success: false,
      message:
        'Demasiados intentos de inicio de sesión. Espera un momento antes de volver a intentar.',
      retryAfter: Math.ceil(config.rateLimit.authWindowMs / 1000),
    });
  },
});

export const emailRateLimit = rateLimit({
  windowMs: config.rateLimit.emailWindowMs,
  max: config.rateLimit.emailMaxRequests,
  message: {
    success: false,
    message: 'El envío de correos ha sido limitado temporalmente.',
    retryAfter: Math.ceil(config.rateLimit.emailWindowMs / 1000),
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    console.log(`Email limit reached for: ${req.body.email || req.ip}`);
    res.status(429).json({
      success: false,
      message: 'Has enviado demasiados correos en poco tiempo. Intenta más tarde.',
      retryAfter: Math.ceil(config.rateLimit.emailWindowMs / 1000),
    });
  },
});