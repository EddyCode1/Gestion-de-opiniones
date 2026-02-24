import Publicacion from './publicaciones.model.js';

export const createPublicacion = async (req, res) => {
  try {
    const { title, category, content } = req.body;
    const { userId, user } = req;

    const publicacion = new Publicacion({
      title,
      category,
      content,
      authorId: userId,
      authorName: `${user.Name} ${user.Surname}`,
    });

    await publicacion.save();

    res.status(201).json({
      success: true,
      message: 'La publicación fue creada correctamente',
      data: publicacion,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'No se pudo crear la publicación',
      error: error.message,
    });
  }
};

export const getPublicaciones = async (req, res) => {
  try {
    const { page = 1, limit = 10, category, authorId } = req.query;

    const filter = { isActive: true };

    if (category) filter.category = category;
    if (authorId) filter.authorId = authorId;

    const publicaciones = await Publicacion.find(filter)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Publicacion.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: publicaciones,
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
      message: 'No fue posible obtener las publicaciones',
      error: error.message,
    });
  }
};

export const getPublicacionById = async (req, res) => {
  try {
    const { id } = req.params;

    const publicacion = await Publicacion.findById(id);

    if (!publicacion) {
      return res.status(404).json({
        success: false,
        message: 'No se encontró la publicación solicitada',
      });
    }

    res.status(200).json({
      success: true,
      data: publicacion,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'No se pudo obtener la publicación',
      error: error.message,
    });
  }
};

export const updatePublicacion = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req;
    const { title, category, content } = req.body;

    const publicacion = await Publicacion.findById(id);

    if (!publicacion) {
      return res.status(404).json({
        success: false,
        message: 'La publicación no existe',
      });
    }

    if (publicacion.authorId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'No tienes autorización para modificar esta publicación',
      });
    }

    if (title !== undefined) publicacion.title = title;
    if (category !== undefined) publicacion.category = category;
    if (content !== undefined) publicacion.content = content;

    await publicacion.save();

    res.status(200).json({
      success: true,
      message: 'La publicación fue actualizada',
      data: publicacion,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'No se pudo actualizar la publicación',
      error: error.message,
    });
  }
};

export const deletePublicacion = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req;

    const publicacion = await Publicacion.findById(id);

    if (!publicacion) {
      return res.status(404).json({
        success: false,
        message: 'La publicación no fue encontrada',
      });
    }

    if (publicacion.authorId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'No tienes permiso para eliminar esta publicación',
      });
    }

    publicacion.isActive = false;
    await publicacion.save();

    res.status(200).json({
      success: true,
      message: 'La publicación fue desactivada correctamente',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'No se pudo eliminar la publicación',
      error: error.message,
    });
  }
};
