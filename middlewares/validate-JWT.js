import { verifyJWT } from '../helpers/generate-jwt.js';
import { findUserById } from '../helpers/user-db.js';

/**
 * Middleware para validar JWT
 */
export const validateJWT = async (req, res, next) => {
  try {
    const tokenCandidates = [
      req.header('authorization'),
      req.header('x-token'),
      req.body?.token,
      req.query?.token,
    ]
      .filter((value) => typeof value === 'string' && value.trim())
      .map((value) => value.replace(/^Bearer\s+/i, '').trim());

    if (tokenCandidates.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'No hay token en la petición',
      });
    }

    let decoded = null;
    let lastError = null;

    for (const candidate of tokenCandidates) {
      try {
        decoded = await verifyJWT(candidate);
        break;
      } catch (error) {
        lastError = error;
      }
    }

    if (!decoded) {
      throw lastError || new Error('Token inválido');
    }

    // Buscar el usuario por ID (decoded.sub es string)
    const user = await findUserById(decoded.sub);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Token no válido - Usuario no existe',
      });
    }

    // Verificar si el usuario está activo
    if (!user.Status) {
      return res.status(423).json({
        success: false,
        message: 'Cuenta desactivada. Contacta al administrador.',
      });
    }

    // Agregar el usuario al request
    req.user = user;
    req.userId = user.Id.toString();

    next();
  } catch (error) {
    let message = 'Error al verificar el token';

    if (error.name === 'TokenExpiredError') {
      message = 'Token expirado';
    } else if (error.name === 'JsonWebTokenError') {
      message = 'Token inválido';
    } else {
      console.error('Error validating JWT:', error);
    }

    return res.status(401).json({
      success: false,
      message,
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};
