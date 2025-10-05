const Pesos = require("../models/ProgresoPesos");
const { StatusCodes } = require("http-status-codes");
const { BadRequestError, NotFoundError } = require("../errors");

const createPesos = async (req, res) => {
  const pesos = await Pesos.create({ ...req.body });
  res.status(StatusCodes.CREATED).json({ pesos });
};

const addPesoEjercicio = async (req, res) => {
  const { userID } = req.user;
  const { ejercicio } = req.body;
  const peso = await Pesos.findOne({ id_usuario: userID });
  if (!peso) {
    throw new NotFoundError(`No se encontro pesos para un usuario con id ${userID}`);
  }
  const addPeso = ejercicio.fecha
    ? await peso.addPesoEjercicio(
        ejercicio.nombre,
        ejercicio.peso,
        ejercicio.repeticiones,
        ejercicio.fecha
      )
    : await peso.addPesoEjercicio(
        ejercicio.nombre,
        ejercicio.peso,
        ejercicio.repeticiones
      );
  if (!addPeso) {
    throw new BadRequestError(`No se pudo agregar el peso`);
  }
  res.status(StatusCodes.OK).json({ addPeso });
};

const addPesoCorporal = async (req, res) => {
  const { userID, tipo_cuenta } = req.user;
  const { id_usuario, pesoCor } = req.body;
  console.log(req.user);
  if (tipo_cuenta == "admin") {
    if (!id_usuario) {
      throw new BadRequestError(`No se ingreso el usuario a agregar el peso`);
    }
    const peso = await Pesos.findOne({ id_usuario: id_usuario });
    if (!peso) {
      throw new NotFoundError(
        `No se encontro pesos para un usuario con id ${id_usuario}`
      );
    }
    const addPeso = await peso.addPesoCorporal(pesoCor.peso, pesoCor.fecha);
    if (!addPeso) {
      throw new BadRequestError(`No se pudo agregar el peso`);
    }
    res.status(StatusCodes.OK).json({ addPeso });
  } else {
    const peso = await Pesos.findOne({ id_usuario: userID });
    if (!peso) {
      throw new NotFoundError(
        `No se encontro pesos para un usuario con id ${userID}`
      );
    }
    const addPeso = pesoCor.fecha
      ? await peso.addPesoCorporal(pesoCor.peso, pesoCor.fecha)
      : await peso.addPesoCorporal(pesoCor.peso);
    if (!addPeso) {
      throw new BadRequestError(`No se pudo agregar el peso`);
    }
    res.status(StatusCodes.OK).json({ addPeso });
  }
};

const getPesosByUser = async (req, res) => {
  const { userID } = req.user;
  const peso = await Pesos.findOne({ id_usuario: userID });
  if (!peso) {
    throw new NotFoundError(`No se encontro pesos para un usuario con id ${userID}`);
  }
  res.status(StatusCodes.OK).json({ peso });
};

const getPesosByUserID = async (req, res) => {
  const { id } = req.params;
  const peso = await Pesos.findOne({ id_usuario: id });
  if (!peso) {
    throw new NotFoundError(`No se encontro pesos para un usuario con id ${id}`);
  }
  res.status(StatusCodes.OK).json({ peso });
};

module.exports = {
  createPesos,
  addPesoEjercicio,
  addPesoCorporal,
  getPesosByUser,
  getPesosByUserID,
};
