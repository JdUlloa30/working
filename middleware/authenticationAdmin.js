const User = require("../models/User");
const jwt = require("jsonwebtoken");
const { UnauthenticatedError } = require("../errors");

const authAdmin = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new UnauthenticatedError("Authentication invalid");
  }
  const token = authHeader.split(" ")[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET_USER);
    const user = await User.findOne({ _id: payload.userID });
    if (user.tipo_cuenta == "user") {
      throw new UnauthenticatedError(
        "El usuario no esta autorizado a realziar estas acciones"
      );
    }
    req.user = { userID: payload.userID, name: payload.name, tipo_cuenta: user.tipo_cuenta };
    next();
  } catch (e) {
    throw new UnauthenticatedError(
      "El usuario no esta autorizado a realziar estas acciones"
    );
  }
};

module.exports = authAdmin;
