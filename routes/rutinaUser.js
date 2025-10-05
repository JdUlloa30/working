const express = require("express");
const router = express.Router();
const {
  
  getRutinasByUser,
} = require("../controllers/rutinaUser");

router.route("/").get(getRutinasByUser)


module.exports = router;
