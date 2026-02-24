import Like from './likes.model.js';
import Publicacion from '../publicaciones/publicaciones.model.js';

// Dar like
export const likePublicacion = async (req, res) => {
  try {
    const { id } = req.params; // publicacionId
    const { userId } = req;

    const publicacion = await Publicacion.findById(id);
    if (!publicacion || !publicacion.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Publicación no encontrada',
      });
    }

    const like = new Like({
      publicacionId: id,
      userId,
    });

    await like.save();

    const totalLikes = await Like.countDocuments({ publicacionId: id });

    res.status(201).json({
      success: true,
      message: 'Like agregado exitosamente',
      data: { totalLikes },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Ya diste like a esta publicación',
      });
    }

    res.status(400).json({
      success: false,
      message: 'Error al dar like',
      error: error.message,
    });
  }
};

// Quitar like
export const unlikePublicacion = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req;

    const result = await Like.findOneAndDelete({
      publicacionId: id,
      userId,
    });

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'No habías dado like a esta publicación',
      });
    }

    const totalLikes = await Like.countDocuments({ publicacionId: id });

    res.status(200).json({
      success: true,
      message: 'Like eliminado exitosamente',
      data: { totalLikes },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al quitar like',
      error: error.message,
    });
  }
};

// Obtener likes de una publicación
export const getLikesByPublicacion = async (req, res) => {
  try {
    const { id } = req.params;

    const totalLikes = await Like.countDocuments({ publicacionId: id });

    res.status(200).json({
      success: true,
      data: { totalLikes },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener likes',
      error: error.message,
    });
  }
};