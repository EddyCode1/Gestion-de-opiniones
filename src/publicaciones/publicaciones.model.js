'use strict';

import mongoose from 'mongoose';

const publicacionSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Debe proporcionar un título para la publicación'],
      trim: true,
      maxLength: [150, 'El título no puede superar los 150 caracteres'],
    },
    category: {
      type: String,
      required: [true, 'Debe indicar una categoría'],
      trim: true,
      maxLength: [50, 'La categoría no puede tener más de 50 caracteres'],
    },
    content: {
      type: String,
      required: [true, 'El contenido de la publicación es obligatorio'],
      trim: true,
      maxLength: [2000, 'El contenido no puede exceder los 2000 caracteres'],
    },
    authorId: {
      type: String,
      required: [true, 'Se requiere el identificador del autor'],
      index: true,
    },
    authorName: {
      type: String,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

publicacionSchema.index({ isActive: 1, createdAt: -1 });
publicacionSchema.index({ authorId: 1, isActive: 1 });
publicacionSchema.index({ category: 1, isActive: 1 });

export default mongoose.model('Publicacion', publicacionSchema);