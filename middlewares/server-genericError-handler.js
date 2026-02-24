import { randomUUID } from 'crypto';

export const errorHandler = (err, req, res, _next) => {
  console.error('Error:', err);
  const traceId = err.traceId || randomUUID();
  const timestamp = new Date().toISOString();
  const errorCode = err.errorCode || null;

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Los datos enviados no cumplen con las reglas establecidas',
      errorCode,
      traceId,
      timestamp,
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'El identificador proporcionado no es válido',
      errorCode,
      traceId,
      timestamp,
    });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const value = err.keyValue[field];
    return res.status(400).json({
      success: false,
      message: `El valor '${value}' ya se encuentra registrado para el campo ${field}`,
      errorCode,
      traceId,
      timestamp,
    });
  }

  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'El token de acceso no es válido',
      errorCode,
      traceId,
      timestamp,
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'La sesión ha expirado, vuelve a iniciar sesión',
      errorCode,
      traceId,
      timestamp,
    });
  }

  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      message: 'El archivo supera el tamaño permitido',
      errorCode,
      traceId,
      timestamp,
    });
  }

  if (err.name === 'MongoNetworkError') {
    return res.status(503).json({
      success: false,
      message: 'No fue posible conectarse con la base de datos',
      errorCode,
      traceId,
      timestamp,
    });
  }

  if (err.status) {
    return res.status(err.status).json({
      success: false,
      message: err.message || 'Ocurrió un problema al procesar la solicitud',
      errorCode: err.errorCode || null,
      traceId,
      timestamp,
    });
  }

  return res.status(500).json({
    success: false,
    message: 'Se produjo un error inesperado en el servidor',
    errorCode,
    traceId,
    timestamp,
  });
};

export const notFound = (req, res) => {
  const traceId = randomUUID();
  const timestamp = new Date().toISOString();
  res.status(404).json({
    success: false,
    message: `No existe el recurso solicitado: ${req.originalUrl}`,
    errorCode: null,
    traceId,
    timestamp,
  });
};

export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};