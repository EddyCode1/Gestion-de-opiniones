import { verifyJWT } from '../helpers/generate-jwt.js';
import { findUserById } from '../helpers/user-db.js';

export const validateJWT = async (req, res, next) => {
  try {
    let token =
      req.header('x-token') ||
      req.header('authorization') ||
      req.body?.token ||
      req.query?.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No se encontró un token en la solicitud',
      });
    }

    token = token.replace(/^Bearer\s+/, '');

    const decoded = await verifyJWT(token);

    const user = await findUserById(decoded.sub);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'El token no corresponde a ningún usuario válido',
      });
    }

    if (!user.Status) {
      return res.status(423).json({
        success: false,
        message: 'La cuenta se encuentra inactiva. Comunícate con soporte.',
      });
    }

    req.user = user;
    req.userId = user.Id.toString();

    next();
  } catch (error) {
    console.error('JWT validation error:', error);

    let message = 'No fue posible validar la sesión';

    if (error.name === 'TokenExpiredError') {
      message = 'La sesión ha caducado';
    } else if (error.name === 'JsonWebTokenError') {
      message = 'El token proporcionado no es válido';
    }

    return res.status(401).json({
      success: false,
      message,
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};