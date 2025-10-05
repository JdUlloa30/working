const mongoose = require("mongoose");

const MembresiaSchema = new mongoose.Schema({
  id_usuario: {
    type: mongoose.Schema.ObjectId,
    required: true,
    unique: true,
  },
  nombre: String,
  precio: {
    type: Number,
    required: true,
  },
  fecha_inicio: {
    type: Date,
    default: Date.now(),
  },
  duracion: {
    type: Number,
    required: true,
  },
  tipo: {
    type: String,
    enum: ["basica", "media", "premium", "sin_membresia"],
    required: true,
  },
  fechas_renovaciones: [
    {
      nombre: String,
      fecha: Date,
      precio: Number,
      duracion: Number,
      tipo: {
        type: String,
        enum: ["basica", "media", "premium", "sin_membresia"],
      },
    },
  ],
});

module.exports = mongoose.model("Membresia", MembresiaSchema);
