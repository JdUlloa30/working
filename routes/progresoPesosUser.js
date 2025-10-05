const express = require("express");
const router = express.Router();
const {
  createPesos,
  addPesoEjercicio,
  getPesosByUser,
  getPesosByUserID,
  addPesoCorporal,
} = require("../controllers/progresoPesosUser");

router.route("/").post(createPesos).get(getPesosByUser);
router.route("/:id").get(getPesosByUserID);
router.patch("/ejercicio", addPesoEjercicio);
router.patch("/peso-corporal", addPesoCorporal);

module.exports = router;
