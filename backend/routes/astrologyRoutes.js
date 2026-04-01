const express = require('express');
const router = express.Router();
const astrologyController = require('../controllers/astrologyController');

router.post('/generate', astrologyController.generateReport);
router.get('/horoscope/:sign', astrologyController.getHoroscope);

module.exports = router;
