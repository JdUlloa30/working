const express = require("express");
const router = express.Router();
const {
  createNotificacion,
  getAllNotificaciones,
  updateNotificacion,
  deleteNotificacion,
} = require("../controllers/notificacionAdmin");

router.route("/").post(createNotificacion).get(getAllNotificaciones);
router.route("/:id").patch(updateNotificacion).delete(deleteNotificacion);

module.exports = router;