const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');

router.get('/home', apiController.getHome);

module.exports = router;
