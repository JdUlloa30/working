const mongoose = require("mongoose");

const CitaSchema = new mongoose.Schema({
  id_usuario: {
    type: mongoose.Schema.ObjectId,
    required: [true, "Ingrese un usuario que almacenara las citas"],
  },
  nombre: {
    type: String,
    required: [true, "Ingrese un titulo a esta cita"],
  },
  descripcion: {
    type: String,
    required: [true, "Ingrese una descripcion a esta cita"],
  },
  fecha: {
    type: Date,
    required: [true, "Ingresa la fecha pra atender la cita"],
  },
  estado: {
    type: String,
    enum: ["Atendida", "Pendiente", "Cancelada"],
    default: "Pendiente",
  },
});

module.exports = mongoose.model("Cita", CitaSchema);
