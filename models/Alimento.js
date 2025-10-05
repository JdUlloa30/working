const mongoose = require("mongoose");

const AlimentoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, "Ingrese el nombre del alimento"],
    unique: true,
  },
  descripcion: {
    type: String,
    required: [true, "Ingrese la descripcion del alimento"],
  },
  calorias: {
    type: Number,
    required: [true, "Ingrese las calorias del alimento"],
  },
  proteinas: {
    type: Number,
    required: [true, "Ingrese las proteinas del alimento"],
  },
  grasas: {
    type: Number,
    required: [true, "Ingrese las grasas del alimento"],
  },
  carbohidratos: {
    type: Number,
    required: [true, "Ingrese los carbohidratos del alimento"],
  },
  cantidad: {
    type: String,
    required: [true, "Ingrese la unidad del alimento"],
  },
});

module.exports = mongoose.model("Alimento", AlimentoSchema);
