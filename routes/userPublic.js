const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/userPublic");

router.get("/", (req, res) => {
  res.status(200).send("JOSUEFIT7 API");
});
router.post("/register", register);
router.post("/login", login);

module.exports = router;
