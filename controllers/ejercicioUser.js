const Ejercicio = require("../models/Ejercicio");
const { StatusCodes } = require("http-status-codes");
const { BadRequestError, NotFoundError } = require("../errors");

const getAllEjercicios = async (req, res) => {
  const ejercicios = await Ejercicio.find({}).sort({ nombre: 1 });
  res.status(StatusCodes.OK).json({ ejercicios, count: ejercicios.length });
};

module.exports = {
  getAllEjercicios,
};
