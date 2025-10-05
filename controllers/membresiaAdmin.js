const Membresia = require("../models/Membresia");
const { StatusCodes } = require("http-status-codes");
const {
  BadRequestError,
  UnauthenticatedError,
  NotFoundError,
} = require("../errors");

const createMembresia = async (req, res) => {
  const membresiaCreada = await Membresia.create(req.body);
  res.status(StatusCodes.CREATED).json({ membresiaCreada });
};

const getMembresias = async (req, res) => {
  const membresias = await Membresia.find({});
  res.status(StatusCodes.OK).json({ membresias });
};

const getMembresia = async (req, res) => {
  const {
    params: { id_usuario },
  } = req;
  const membresia = await Membresia.findOne({ id_usuario: id_usuario });
  if (!membresia) {
    throw new NotFoundError(`No existe membresia para el usuario`);
  }
  res.status(StatusCodes.OK).json({ membresia });
};

const updateMembresia = async (req, res) => {
  const {
    params: { id_usuario },
  } = req;
  const membresia = await Membresia.findOneAndUpdate(
    { id_usuario: id_usuario },
    req.body,
    {
      new: true,
      runValidators: true,
    }
  );
  if (!membresia) {
    throw new NotFoundError(`No existe membresia para el usuario`);
  }
  res.status(StatusCodes.OK).json({ membresia });
};

const deleteMembresia = async (req, res) => {
  const {
    params: { id_usuario },
  } = req;
  const membresia = await Membresia.findOneAndUpdate(
    { id_usuario: id_usuario },
    {
      tipo: "sin_membresia",
    },
    {
      new: true,
      runValidators: true,
    }
  );
  if (!membresia) {
    throw new NotFoundError(`No existe membresia para el usuario`);
  }
  res.status(StatusCodes.OK).json({ membresia });
};

module.exports = {
  createMembresia,
  getMembresias,
  getMembresia,
  updateMembresia,
  deleteMembresia,
};