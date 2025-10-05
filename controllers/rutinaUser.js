const Rutina = require("../models/Rutina");
const Ejercicio = require("../models/Ejercicio");
const { StatusCodes } = require("http-status-codes");
const { BadRequestError, NotFoundError } = require("../errors");

const getRutinasByUser = async (req, res) => {
  const { userID } = req.user;
  const rutinas = await Rutina.find({ id_usuario: userID }).sort("date");
  res.status(StatusCodes.OK).json({ rutinas, count: rutinas.length });
};

module.exports = {
  getRutinasByUser,
};
