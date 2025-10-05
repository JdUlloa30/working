const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { UnauthenticatedError } = require('../errors');

const auth = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new UnauthenticatedError("Authentication invalid");
    }
    const token = authHeader.split(' ')[1];
    try{
        const payload = jwt.verify(token, process.env.JWT_SECRET_USER);
        req.user = {userID: payload.userID, nombre: payload.nombre, tipo_cuenta: payload.tipo_cuenta};
        next();
    }catch (e) {
        try{
            const payload = jwt.verify(token, process.env.JWT_SECRET_ADMIN);
            req.user = {userID: payload.userID, name: payload.name, tipo_cuenta: payload.tipo_cuenta};
            next();
        }catch (e) {
            throw new UnauthenticatedError("Authentication invalid");
        }
    }
};

module.exports = auth;