'use strict';

import mongoose from 'mongoose';

const commentSchema = mongoose.Schema(
  {
    publicacionId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, 'El identificador de la publicación es obligatorio'],
      ref: 'Publicacion',
      index: true,
    },
    content: {
      type: String,
      required: [true, 'El texto del comentario es obligatorio'],
      trim: true,
      maxLength: [500, 'El comentario no puede superar los 500 caracteres'],
    },
    authorId: {
      type: String,
      required: [true, 'El identificador del autor es obligatorio'],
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

commentSchema.index({ publicacionId: 1, isActive: 1, createdAt: -1 });
commentSchema.index({ authorId: 1, isActive: 1 });

export default mongoose.model('Comment', commentSchema);