const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const UserSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, "Ingresa un nombre"],
    trim: [true, "El nombre no puede tener espacios al principio o al final"],
    minlength: [3, "El nombre debe contener al menos 3 letras"],
    maxlength: [70, "El nombre no puede tener mas de 70 letras"],
  },
  email: {
    type: String,
    required: [true, "Ingresa un correo electronico"],
    unique: [true, "El correo electronico ya esta registrado"],
    match: [
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "Ingresa un Email Valido",
    ],
  },
  password: {
    type: String,
    required: [true, "Ingresa una contraseña"],
    minlength: [8, "La contraseña tiene que contener al menos 8 caracteres"],
    validate: {
      validator: function (v) {
        return /[a-zA-Z]/.test(v) && /[0-9]/.test(v) && /[^a-zA-Z0-9]/.test(v);
      },
      message: (props) =>
        "La contraseña debe contener al menos un número, una letra y un carácter especial.",
    },
  },
  telefono: {
    type: String,
    unique: [true, "El numero de telefono ya esta registrado"],
    required: [true, "Ingresa un numero de celular"],
    minlength: [10, "El numero debe tener al menos 10 caracteres"],
  },
  direccion: {
    type: String,
    required: [true, "Ingresa una direccion"],
  },
  tipo_cuenta: {
    type: String,
    enum: ["admin", "user"],
    default: "user",
  },
  altura: {
    type: Number,
    required: [true, "Ingresa una altura"],
  },
  preguntas: [
    {
      pregunta: {
        type: String,
        unique: true,
        // required: [true, "Ingresa una pregunta"],
      },
      respuesta: {
        type: String,
        // required: [true, "Ingresa una respuesta"],
      },
    },
  ],
});

UserSchema.pre("save", async function () {
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

UserSchema.methods.createJWT = function () {
  return jwt.sign(
    { userID: this._id, nombre: this.nombre, tipo_cuenta: this.tipo_cuenta },
    process.env.JWT_SECRET_USER,
    {
      expiresIn: process.env.JWT_LIFETIME,
    }
  );
};

UserSchema.methods.comparePasswords = async function (password) {
  const isMatch = await bcrypt.compare(password, this.password);
  return isMatch;
};

module.exports = mongoose.model("User", UserSchema);
