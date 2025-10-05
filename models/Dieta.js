const mongoose = require("mongoose");

const DietaSchema = new mongoose.Schema({
  id_usuario: {
    type: mongoose.Schema.ObjectId,
    required: [true, "Ingrese un usuario al que se le asignara la dieta"],
  },
  date: {
    type: Date,
    default: () => new Date(+new Date()),
  },
  dias: [
    {
      nombre_dia: {
        type: String,
        required: [true, "Ingrese el nombre del dia"],
      },
      comidas: [
        {
          nombre: {
            type: String,
            required: [true, "Ingrese el nombre de la comida"],
          },
          opciones: [
            {
              nombre: {
                type: String,
                required: [true, "Ingrese el nombre de la opcion"],
              },
              img: {
                type: String,
              },
              alimentos_opcion: [
                {
                  alimento_id: {
                    type: mongoose.Schema.ObjectId,
                    required: [true, "Ingrese el id del alimento"],
                  },
                  alimento: {
                    type: String,
                    required: [true, "Ingrese el nombre del alimento"],
                  },
                  cantidad: {
                    type: Number,
                    required: [true, "Ingrese la cantidad del alimento"],
                  },
                  unidad: {
                    type: String,
                    required: [
                      true,
                      "ingrese la unidad de la cantidad del alimento",
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          timestamps: true,
        },
      ],
    },
  ],
});

DietaSchema.methods.addDia = function (dia) {
  this.dias.push(dia);
  return this.save();
};

module.exports = mongoose.model("Dieta", DietaSchema);
