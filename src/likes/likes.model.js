'use strict';

import mongoose from 'mongoose';

const likeSchema = mongoose.Schema(
  {
    publicacionId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Publicacion',
      index: true,
    },
    userId: {
      type: String,
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

likeSchema.index({ publicacionId: 1, userId: 1 }, { unique: true });

export default mongoose.model('Like', likeSchema);