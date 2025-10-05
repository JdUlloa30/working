const express = require("express");
const router = express.Router();
const {
  getRutinaByID,
  getRutinasByUserID,
  createRutina,
  updateRutina,
  deleteRutina,
} = require("../controllers/rutinaAdmin");

router.route("/").post(createRutina);
router.route("/:id").get(getRutinaByID).patch(updateRutina).delete(deleteRutina);
router.route("/usuario/:userID").get(getRutinasByUserID);

module.exports = router;
