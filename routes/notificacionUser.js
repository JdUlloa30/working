const express = require("express");
const router = express.Router();
const {
  getNotificacionByUser
} = require("../controllers/notificacionUser");

router.route("/user").get(getNotificacionByUser);

module.exports = router;