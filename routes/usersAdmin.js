const express = require("express");
const router = express.Router();

const { getAllUsers, getUser } = require("../controllers/userAdmin");

router.route("/").get(getAllUsers);
router.route("/:id").get(getUser);

module.exports = router;
