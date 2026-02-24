'use strict';

import mongoose from 'mongoose';

const reportSchema = mongoose.Schema(
  {
    usuarioId: {
      type: String,
      required: true,
      index: true,
    },
    tipo: {
      type: String,
      enum: ['PUBLICACION', 'COMENTARIO'],
      required: true,
    },
    objetivoId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
    },
    motivo: {
      type: String,
      required: true,
      maxLength: [200, 'El motivo no puede exceder 200 caracteres'],
    },
    estado: {
      type: String,
      enum: ['PENDIENTE', 'REVISADO'],
      default: 'PENDIENTE',
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Evitar reportes duplicados
reportSchema.index({ usuarioId: 1, tipo: 1, objetivoId: 1 }, { unique: true });

export default mongoose.model('Report', reportSchema);