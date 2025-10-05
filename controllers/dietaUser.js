const Dieta = require("../models/Dieta");
const { StatusCodes } = require("http-status-codes");
const { BadRequestError, NotFoundError } = require("../errors");

const getDietasByUser = async (req, res) => {
  const { userID } = req.user;
  const dietas = await Dieta.find({ id_usuario: userID }).sort("createdAt");
  res.status(StatusCodes.OK).json({ dietas, count: dietas.length });
};

module.exports = {
    getDietasByUser
}
