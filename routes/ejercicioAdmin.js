const express = require("express");
const router = express.Router();
const {
  createEjercicio,
  updateEjercicio,
  deleteEjercicio,
} = require("../controllers/ejercicioAdmin");

router.post("/", createEjercicio);
router.route("/:id").patch(updateEjercicio).delete(deleteEjercicio);

module.exports = router;