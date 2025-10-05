const mongoose = require("mongoose");

const RutinaSchema = new mongoose.Schema({
    id_usuario: {
        type: mongoose.Schema.ObjectId,
        required: [true, "Agregale a un usuario esta rutina"]
    },
    nombre: {
        type: String,
        required: [true, "Agregale un nombre a la Rutina"]
    },
    date:{
        type: Date,
        default: () => new Date(+new Date()),
    },
    dias: [
        {
            dia: {
                type: String,
                required: [true, "Ingresa los dias de esta rutina"]
            },
            calorias_a_quemar:{
                type: Number,
                required: [true,"Ingresa las calorias que se queman en este dia"]
            },
            musculo:{
                type: String,
                required: [true, "Ingresa el musculo que trabaja"]
            },
            ejercicios:[
                {
                    ejercicio_id:{
                        type: mongoose.Schema.ObjectId,
                    },
                    nombre:{
                        type: String
                    },
                    leyenda:{
                        type: String
                    },
                    descripcion:{
                        type: String
                    },
                    tipo:{
                        type: String
                    },
                    repeticiones:{
                        type: Number
                    },
                    series: {
                        type: Number
                    }
                }
            ]
        }
    ]
});

RutinaSchema.methods.addEjercicioExtraInformation = async function (ejercicios){
    const rutina = this;
    await this.dias.map(async (dia) => {
        dia.ejercicios.map((ejercicio) => {
            const ejercicioEncontrado = ejercicios.find((ejercicioEncontrado) => {
                return ejercicioEncontrado._id.toString() === ejercicio.ejercicio_id.toString();
            });
            ejercicio.nombre = ejercicioEncontrado.nombre;
            ejercicio.leyenda = ejercicioEncontrado.leyenda;
            ejercicio.descripcion = ejercicioEncontrado.descripcion;
            ejercicio.tipo = ejercicioEncontrado.tipo;

            return ejercicio;
        });
    }
    );
    this.save();
}

module.exports = mongoose.model("Rutina", RutinaSchema);