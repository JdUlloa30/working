const Dieta = require("../models/Dieta");
const { StatusCodes } = require("http-status-codes");
const { BadRequestError, NotFoundError } = require("../errors");

const createDieta = async (req, res) => {
  const dieta = await Dieta.create({ ...req.body });
  res.status(StatusCodes.CREATED).json({ dieta });
};

const getAllDietas = async (req, res) => {
  const dietas = await Dieta.find({}).sort("date");
  res.status(StatusCodes.OK).json({ dietas, count: dietas.length });
};

const getDietaByID = async (req, res) => {
  const {
    params: { id: _id },
  } = req;
  const dieta = await Dieta.findById(_id);
  if (!dieta) {
    throw new NotFoundError(`No se encontro dieta con id ${_id}`);
  }
  res.status(StatusCodes.OK).json({ dieta });
};

const getDietasByUserID = async (req, res) => {
  const { userID } = req.params;
  const dietas = await Dieta.find({ id_usuario: userID }).sort("date");
  res.status(StatusCodes.OK).json({ dietas, count: dietas.length });
};

const updateDieta = async (req, res) => {
  const {
    params: { id: _id },
  } = req;
  if (Object.keys(req.body).length === 0) {
    throw new BadRequestError("Debe ingresar datos para actualizar la dieta");
  }
  const dieta = await Dieta.findByIdAndUpdate({ _id }, req.body, {
    new: true,
    runValidators: true,
  });
  if (!dieta) {
    throw new NotFoundError(`No se encontro dieta con id ${_id}`);
  }
  res.status(StatusCodes.OK).json({ dieta });
};

const deleteDieta = async (req, res) => {
  const {
    params: { id: _id },
  } = req;
  const dieta = await Dieta.findByIdAndRemove(_id);
  if (!dieta) {
    throw new NotFoundError(`No se encontro dieta con id ${_id}`);
  }
  res.status(StatusCodes.OK).send({ dieta });
};

module.exports = {
  createDieta,
  getAllDietas,
  getDietaByID,
  getDietasByUserID,
  updateDieta,
  deleteDieta,
};
