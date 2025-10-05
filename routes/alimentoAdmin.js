const express = require("express");
const router = express.Router();

const {getAlimentos, getAlimento, createAlimento, updateAlimento, deleteAlimento} = require("../controllers/alimentoAdmin");

router.route("/").get(getAlimentos).post(createAlimento);
router.route("/:id").get(getAlimento).patch(updateAlimento).delete(deleteAlimento);

module.exports = router;