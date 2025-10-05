const User = require("../models/User");
const ProgresoPesos = require("../models/ProgresoPesos");
const Membresia = require("../models/Membresia");
const { StatusCodes } = require("http-status-codes");
const {
  BadRequestError,
  UnauthenticatedError,
  NotFoundError,
} = require("../errors");

const register = async (req, res) => {
  const { secretKey, user, extra_data, secreto } = req.body;
  if (user.tipo_cuenta && user.tipo_cuenta === "admin") {
    if (secretKey !== process.env.ADMIN_SECRET) {
      throw new UnauthenticatedError("Secreto para Registrar Admin Invalido");
    }
  }
  if (extra_data.membresia !== "basica") {
    throw new UnauthenticatedError(
      "Por el momento solo se permite membresia basica"
    );
  } 
  const newUser = await User.create(user);
  const newProgresoPesos = await ProgresoPesos.create({
    id_usuario: newUser._id,
    ejercicios: [],
    peso_corporal: [
      {
        peso: extra_data.peso,
      },
    ],
  });
  const newMembresia = await Membresia.create({
    id_usuario: newUser._id,
    nombre: "Membresia Activada por Admin",
    precio: 0,
    duracion: 1,
    tipo: extra_data.membresia,
    fechas_renovaciones: [],
  });

  const token = newUser.createJWT();
  res.status(StatusCodes.OK).json({
    user: newUser,
    membresia: newMembresia.tipo,
    token,
  });
};
const login = async (req, res) => {
  const { emailTel, contrasenia } = req.body;
  if (!emailTel || !contrasenia) {
    throw new BadRequestError("Porfavor ingrese email y contraseña");
  }
  const user = await User.findOne({ email: emailTel });
  if (user) {
    const isPasswordCorrect = await user.comparePasswords(contrasenia);
    const membresia = await Membresia.findOne({ id_usuario: user._id });
    if (!isPasswordCorrect) {
      throw new UnauthenticatedError("Credenciales invalidas");
    }
    const token = user.createJWT();
    res.status(StatusCodes.OK).json({
      user,
      membresia: membresia.tipo,
      token,
    });
  } else {
    const user = await User.findOne({ telefono: emailTel });
    if (!user) {
      throw new NotFoundError("Usuario no encontrado");
    }
    const isPasswordCorrect = await user.comparePasswords(contrasenia);
    const membresia = await Membresia.findOne({ id_usuario: user._id });
    // const membresia = {tipo: "No tiene membresia"};
    if (!isPasswordCorrect) {
      throw new UnauthenticatedError("Credenciales invalidas");
    }
    const token = user.createJWT();
    res.status(StatusCodes.OK).json({
      user,
      membresia: membresia.tipo,
      token,
    });
  }
};

module.exports = {
  register,
  login,
};
