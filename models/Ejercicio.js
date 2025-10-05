const mongoose = require("mongoose");

const EjercicioSchema = new mongoose.Schema({
  nombre: String,
  descripcion: String,
  video: String,
  leyenda: {
    type: String,
  },
  tipo: {
    type: String,
    enum: ["pesas", "cardio"],
  },
});

module.exports = mongoose.model("Ejercicio", EjercicioSchema);
