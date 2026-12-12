const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');

router.get('/home', apiController.getHome);
router.post('/contact', apiController.submitContact);

module.exports = router;
