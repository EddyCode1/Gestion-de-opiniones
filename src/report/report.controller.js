import Report from './report.model.js';
import Publicacion from '../publicaciones/publicaciones.model.js';
import Comment from '../comments/comment.model.js';

// Crear reporte
export const createReport = async (req, res) => {
  try {
    const { tipo, objetivoId, motivo } = req.body;
    const { userId } = req;

    let target;

    if (tipo === 'PUBLICACION') {
      target = await Publicacion.findById(objetivoId);
    } else if (tipo === 'COMENTARIO') {
      target = await Comment.findById(objetivoId);
    }

    if (!target) {
      return res.status(404).json({
        success: false,
        message: 'Elemento a reportar no encontrado',
      });
    }

    const report = new Report({
      usuarioId: userId,
      tipo,
      objetivoId,
      motivo,
    });

    await report.save();

    res.status(201).json({
      success: true,
      message: 'Reporte creado exitosamente',
      data: report,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Ya reportaste este elemento',
      });
    }

    res.status(400).json({
      success: false,
      message: 'Error al crear reporte',
      error: error.message,
    });
  }
};

// Obtener reportes (admin)
export const getReports = async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: reports,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener reportes',
      error: error.message,
    });
  }
};

// Marcar reporte como revisado
export const reviewReport = async (req, res) => {
  try {
    const { id } = req.params;

    const report = await Report.findById(id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Reporte no encontrado',
      });
    }

    report.estado = 'REVISADO';
    await report.save();

    res.status(200).json({
      success: true,
      message: 'Reporte marcado como revisado',
      data: report,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al revisar reporte',
      error: error.message,
    });
  }
};