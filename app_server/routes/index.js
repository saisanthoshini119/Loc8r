var express = require('express');
var router = express.Router();

const ctrlLocations = require('../controllers/location');
const ctrlOthers = require('../controllers/others');

// Use controller for home page
router.get('/', ctrlLocations.homelist);
router.get('/home', ctrlLocations.homelist);
router.get('/location', ctrlLocations.locationInfo);
router.get('/location/review/new', ctrlLocations.addReview);
router.get('/others', ctrlOthers.about);

module.exports = router;


