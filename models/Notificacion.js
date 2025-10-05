const mongoose = require("mongoose");

const NotificacionesSchema = new mongoose.Schema(
  {
    id_usuario: mongoose.Schema.ObjectId,
    asunto: String,
    contenido: String,
    pedido: Boolean,
    id_pedido: mongoose.Schema.ObjectId,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Notificaciones", NotificacionesSchema);
