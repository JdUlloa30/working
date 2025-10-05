const express = require("express");
const router = express.Router();

const {
  createCita,
  getAllCitas,
  getCitaByUserAdmin,
  updateCita,
  deleteCita,
} = require("../controllers/citaAdmin");

router.route("/").post(createCita).get(getAllCitas);
router.route("/user-admin/:id").get(getCitaByUserAdmin);
router.route("/:id").patch(updateCita).delete(deleteCita);

module.exports = router;
