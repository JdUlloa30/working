const Cita = require("../models/Cita");
const { StatusCodes } = require("http-status-codes");
const {
  BadRequestError,
  UnauthenticatedError,
  NotFoundError,
} = require("../errors");

const getCitabyUser = async (req, res) => {
  const { userID } = req.user;
  const citas = await Cita.find({ id_usuario: userID }).sort("createdAt");
  res.status(StatusCodes.OK).json({ citas, count: citas.length });
};

module.exports = {
  getCitabyUser,
};
