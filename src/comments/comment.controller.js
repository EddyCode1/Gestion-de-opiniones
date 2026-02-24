import Comment from './comment.model.js';
import Publicacion from '../publicaciones/publicaciones.model.js';

export const createComment = async (req, res) => {
  try {
    const { publicacionId, content } = req.body;
    const { userId, user } = req;

    const publicacion = await Publicacion.findById(publicacionId);
    if (!publicacion || !publicacion.isActive) {
      return res.status(404).json({
        success: false,
        message: 'La publicación indicada no existe o está inactiva',
      });
    }

    const comment = new Comment({
      publicacionId,
      content,
      authorId: userId,
      authorName: `${user.Name} ${user.Surname}`,
    });

    await comment.save();

    res.status(201).json({
      success: true,
      message: 'El comentario fue registrado correctamente',
      data: comment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'No se pudo registrar el comentario',
      error: error.message,
    });
  }
};

export const getCommentsByPublicacion = async (req, res) => {
  try {
    const { publicacionId } = req.params;
    const { page = 1, limit = 20 } = req.query;

    const publicacion = await Publicacion.findById(publicacionId);
    if (!publicacion) {
      return res.status(404).json({
        success: false,
        message: 'La publicación solicitada no fue encontrada',
      });
    }

    const filter = { publicacionId, isActive: true };

    const comments = await Comment.find(filter)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Comment.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: comments,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalRecords: total,
        limit: parseInt(limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Ocurrió un problema al obtener los comentarios',
      error: error.message,
    });
  }
};

export const getCommentById = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await Comment.findById(id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'No se localizó el comentario solicitado',
      });
    }

    res.status(200).json({
      success: true,
      data: comment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'No fue posible obtener el comentario',
      error: error.message,
    });
  }
};

export const updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req;
    const { content } = req.body;

    const comment = await Comment.findById(id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'El comentario no existe',
      });
    }

    if (comment.authorId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'No tienes autorización para modificar este comentario',
      });
    }

    if (content !== undefined) {
      comment.content = content;
    }

    await comment.save();

    res.status(200).json({
      success: true,
      message: 'El comentario fue actualizado correctamente',
      data: comment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'No se pudo actualizar el comentario',
      error: error.message,
    });
  }
};

export const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req;

    const comment = await Comment.findById(id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'El comentario no existe',
      });
    }

    if (comment.authorId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'No tienes autorización para eliminar este comentario',
      });
    }

    comment.isActive = false;
    await comment.save();

    res.status(200).json({
      success: true,
      message: 'El comentario fue removido correctamente',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'No se pudo eliminar el comentario',
      error: error.message,
    });
  }
};
