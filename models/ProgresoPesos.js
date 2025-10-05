const mongoose = require("mongoose");

const ProgresoPesosSchema = new mongoose.Schema({
  id_usuario: {
    type: mongoose.Schema.ObjectId,
    required: [true, "Ingresa un usuario al que asiganaras los pesos"],
  },
  ejercicios: [
    {
      nombre_ejercicio: {
        type: String,
        required: [
          true,
          "Ingrea el nombre del ejercicio al que vas a asignar el peso",
        ],
      },
      historia_pesos: [
        {
          peso: {
            type: Number,
            required: [true, "Ingresa el valor del peso a agregar"],
          },
          repeticiones: {
            type: Number,
            required: [true, "Ingresa las repeticiones del peso a agregar"],
          },
          fecha: {
            type: Date,
            default: () => new Date(+new Date()),
          },
        },
      ],
    },
  ],
  peso_corporal: [
    {
      peso: {
        type: Number,
        required: [true, "Ingresa el peso corporal"],
      },
      fecha: {
        type: Date,
        default: () => new Date(+new Date()),
      },
    },
  ],
});

ProgresoPesosSchema.methods.addPesoEjercicio = function (
  nombreEjercicio,
  peso,
  repeticiones,
  fecha
) {
  const ejercicioIndex = this.ejercicios.findIndex(
    (ejercicio) => ejercicio.nombre_ejercicio === nombreEjercicio
  );

  if (ejercicioIndex !== -1) {
    // El ejercicio ya existe, agregamos un nuevo histórico de pesos
    this.ejercicios[ejercicioIndex].historia_pesos.push({
      peso,
      repeticiones,
      fecha,
    });
  } else {
    // El ejercicio no existe, lo creamos y agregamos el primer histórico de pesos
    this.ejercicios.push({
      nombre_ejercicio: nombreEjercicio,
      historia_pesos: [{ peso, repeticiones, fecha }],
    });
  }
  this.save();
  return this;
};
ProgresoPesosSchema.methods.addPesoCorporal = function (peso, fecha) {
  if (fecha) {
    this.peso_corporal.push({ peso, fecha });
  } else {
    this.peso_corporal.push({ peso });
  }
  this.save();
  return this;
};

module.exports = mongoose.model("ProgresoPesos", ProgresoPesosSchema);
