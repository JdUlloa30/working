const express = require("express");
const router = express.Router();

const {
    createMembresia,
    getMembresias,
    getMembresia,
    updateMembresia,
    deleteMembresia,
    } = require("../controllers/membresiaAdmin");

router.route("/").post(createMembresia).get(getMembresias);
router.route("/:id_usuario").get(getMembresia).patch(updateMembresia).delete(deleteMembresia);

module.exports = router;