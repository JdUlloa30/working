const express = require("express");
const router = express.Router();
const { getDietasByUser } = require("../controllers/dietaUser");

router.route("/user").get(getDietasByUser);

module.exports = router;