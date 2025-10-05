const express = require("express");
const router = express.Router();
const {
  createDieta,
  getAllDietas,
  getDietaByID,
  getDietasByUserID,
  updateDieta,
  deleteDieta,
} = require("../controllers/dietaAdmin");

router.route("/").get(getAllDietas).post(createDieta);
router.route("/:id").get(getDietaByID).patch(updateDieta).delete(deleteDieta);
router.route("/usuario/:userID").get(getDietasByUserID);

module.exports = router;
