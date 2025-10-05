const alimento = require("../models/Alimento");
const { StatusCodes } = require("http-status-codes");
const {
  BadRequestError,
  UnauthenticatedError,
  NotFoundError,
} = require("../errors");

const createAlimento = async (req, res) => {
  const alimentoCreado = await alimento.create(req.body);
  res.status(StatusCodes.CREATED).json({ alimentoCreado });
};

const getAlimentos = async (req, res) => {
  const alimentos = await alimento.find({});
  res.status(StatusCodes.OK).json({ alimentos });
};

const getAlimento = async (req, res) => {
  const alimento = await alimento.findOne({ _id: req.params.id });
  if (!alimento) {
    throw new NotFoundError(`No existe el alimento con el id ${req.params.id}`);
  }
  res.status(StatusCodes.OK).json({ alimento });
};

const updateAlimento = async (req, res) => {
  const alimento = await alimento.findOneAndUpdate(
    { _id: req.params.id },
    req.body,
    { new: true, runValidators: true }
  );
  if (!alimento) {
    throw new NotFoundError(`No existe el alimento con el id ${req.params.id}`);
  }
  res.status(StatusCodes.OK).json({ alimento });
};

const deleteAlimento = async (req, res) => {
  const alimento = await alimento.findOneAndRemove({ _id: req.params.id });
  if (!alimento) {
    throw new NotFoundError(`No existe el alimento con el id ${req.params.id}`);
  }
  res.status(StatusCodes.OK).send();
};

module.exports = {
  getAlimentos,
  getAlimento,
  createAlimento,
  updateAlimento,
  deleteAlimento,
};
