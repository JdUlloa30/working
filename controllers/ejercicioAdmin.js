const Ejercicio = require("../models/Ejercicio");
const { StatusCodes } = require("http-status-codes");
const { BadRequestError, NotFoundError } = require("../errors");

const createEjercicio = async (req, res) => {
  const ejercicio = await Ejercicio.create({ ...req.body });
  res.status(StatusCodes.CREATED).json({ ejercicio });
};

const updateEjercicio = async (req, res) => {
  const {
    params: { id: _id },
  } = req;
  if (Object.keys(req.body).length === 0) {
    throw new BadRequestError("Debe ingresar datos para actualizar");
  }
  const ejercicio = await Ejercicio.findByIdAndUpdate({ _id }, req.body, {
    new: true,
    runValidators: true,
  });
  if (!ejercicio) {
    throw new NotFoundError(`No se encontro ejercicio con id ${_id}`);
  }
  res.status(StatusCodes.OK).json({ ejercicio });
};

const deleteEjercicio = async (req, res) => {
  const {
    params: { id: _id },
  } = req;
  const ejercicio = await Ejercicio.findByIdAndRemove(_id);
  if (!ejercicio) {
    throw new NotFoundError(`No se encontro ejercicio con id ${_id}`);
  }
  res.status(StatusCodes.OK).send({ ejercicio });
};

module.exports = {
  createEjercicio,
  updateEjercicio,
  deleteEjercicio,
};
