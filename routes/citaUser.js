const express = require('express');
const router = express.Router();
const {getCitabyUser} = require('../controllers/citaUser');

router.route('/user/').get(getCitabyUser);

module.exports = router;