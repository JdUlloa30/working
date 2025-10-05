const Rutina = require("../models/Rutina");
const Ejercicio = require("../models/Ejercicio");
const { StatusCodes } = require("http-status-codes");
const { BadRequestError, NotFoundError } = require("../errors");

const createRutina = async (req, res) => {
  const { id_usuario, nombre, dias } = req.body;
  const ejercicios = await Ejercicio.find();
  const rutina = await Rutina.create({
    id_usuario,
    nombre,
    dias,
  });
  await rutina.addEjercicioExtraInformation(ejercicios);
  res.status(StatusCodes.CREATED).json(rutina);
};

const updateRutina = async (req, res) => {
  const {
    params: { id: _id },
  } = req;
  if (Object.keys(req.body).length === 0) {
    throw new BadRequestError("Debe ingresar datos para actualizar");
  }
  const rutina = await Rutina.findByIdAndUpdate({ _id }, req.body, {
    new: true,
    runValidators: true,
  });
  if (!rutina) {
    throw new NotFoundError(`No se encontró rutina con id ${_id}`);
  }
  res.status(StatusCodes.OK).json({ rutina });
};

const deleteRutina = async (req, res) => {
  const {
    params: { id: _id },
  } = req;
  const rutina = await Rutina.findByIdAndRemove(_id);
  if (!rutina) {
    throw new NotFoundError(`No se encontró rutina con id ${_id}`);
  }
  res.status(StatusCodes.OK).send({ rutina });
};

const getRutinaByID = async (req, res) => {
  const {
    params: { id: _id },
  } = req;
  const rutina = await Rutina.findById(_id);
  if (!rutina) {
    throw new NotFoundError(`No se encontro rutina con id ${_id}`);
  }
  res.status(StatusCodes.OK).json({ rutina });
};

const getRutinasByUserID = async (req, res) => {
  const { userID } = req.params;
  const rutinas = await Rutina.find({ id_usuario: userID }).sort("date");
  res.status(StatusCodes.OK).json({ rutinas, count: rutinas.length });
};

module.exports = {
  getRutinasByUserID,
  getRutinaByID,
  createRutina,
  updateRutina,
  deleteRutina,
};
