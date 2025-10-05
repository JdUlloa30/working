const Notificacion = require("../models/Notificacion");
const { StatusCodes } = require("http-status-codes");
const { BadRequestError, NotFoundError } = require("../errors");

const createNotificacion = async (req, res) => {
  const notificacion = await Notificacion.create({ ...req.body });
  res.status(StatusCodes.CREATED).json({ notificacion });
};

const getAllNotificaciones = async (req, res) => {
  const notificaciones = await Notificacion.find({}).sort("createdAt");
  res.status(StatusCodes.OK).json({ notificaciones, count: notificaciones.length });
};

const updateNotificacion = async (req, res) => {
  const {
    params: { id: _id },
  } = req;
  if (Object.keys(req.body).length === 0) {
    throw new BadRequestError("Debe ingresar datos para actualizar");
  }
  const notificacion = await Notificacion.findByIdAndUpdate({ _id }, req.body, {
    new: true,
    runValidators: true,
  });
  if (!notificacion) {
    throw new NotFoundError(`No se encontro notificacion con id ${_id}`);
  }
  res.status(StatusCodes.OK).json({ notificacion });
};

const deleteNotificacion = async (req, res) => {
  const {
    params: { id: _id },
  } = req;
  const notificacion = await Notificacion.findByIdAndRemove(_id);
  if (!notificacion) {
    throw new NotFoundError(`No se encontro notificacion con id ${_id}`);
  }
  res.status(StatusCodes.OK).send({ notificacion });
};

module.exports = {
  createNotificacion,
  getAllNotificaciones,
  updateNotificacion,
  deleteNotificacion,
};
