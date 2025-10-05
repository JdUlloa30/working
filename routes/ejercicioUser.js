const express = require("express");
const router = express.Router();
const {
  getAllEjercicios,
} = require("../controllers/ejercicioUser");

router.get("/", getAllEjercicios);

module.exports = router;