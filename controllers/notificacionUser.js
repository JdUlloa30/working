const Notificacion = require("../models/Notificacion");
const { StatusCodes } = require("http-status-codes");
const { BadRequestError, NotFoundError } = require("../errors");

const getNotificacionByUser = async (req, res) => {
  const {userID} = req.user;
  const notificaciones = await Notificacion.find({ id_usuario: userID }).sort(
    "createdAt"
  );
  res.status(StatusCodes.OK).json({ notificaciones });
};

module.exports = {
  getNotificacionByUser,
};
