const Cita = require("../models/Cita");
const { StatusCodes } = require("http-status-codes");
const { BadRequestError, UnauthenticatedError,NotFoundError } = require("../errors");

const createCita = async (req, res) => {
  const cita = await Cita.create({ ...req.body });
  res.status(StatusCodes.CREATED).json({ cita });
};

const getAllCitas = async (req, res) => {
  const citas = await Cita.find({}).sort("fecha");
  res.status(StatusCodes.OK).json({ citas });
}

const getCitaByUserAdmin = async (req, res) => {
  const {
    params: { id: _id },
  } = req;
  const citas = await Cita.find({ id_usuario: _id }).sort("createdAt");
  if (!citas) {
    throw new NotFoundError(`No se encontro citas para el usuario con id ${_id}`);
  }
  res.status(StatusCodes.OK).json({ citas });
}

const updateCita = async (req, res) => {
  const {
    params: { id: _id },
  } = req;
  if (Object.keys(req.body).length === 0) {
    throw new BadRequestError("Debe ingresar datos para actualizar la cita");
  }
  const cita = await Cita.findByIdAndUpdate({ _id }, req.body, {
    new: true,
    runValidators: true,
  });
  if (!cita) {
    throw new NotFoundError(`No se encontro una cita con id ${_id}`);
  }
  res.status(StatusCodes.OK).json({ cita });
};
const deleteCita = async (req, res) => {
  const {
    params: { id: _id },
  } = req;
  const cita = await Cita.findByIdAndRemove(_id);
  if (!cita) {
    throw new NotFoundError(`No se encontro cita con id ${_id}`);
  }
  res.status(StatusCodes.OK).send({ cita });
};

module.exports = {
  createCita,
  getAllCitas,
  getCitaByUserAdmin,
  updateCita,
  deleteCita,
};
