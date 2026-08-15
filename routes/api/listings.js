const express = require('express');
const router = express.Router();
const listingsCtrl = require('../../controllers/api/listings');
const ensureLoggedIn = require('../../config/ensureLoggedIn');
const upload = require('../../config/uploadImages');


//INDUCES
//INDEX
// GET /api/items
router.get('/', listingsCtrl.getAllListings);
router.get('/available', listingsCtrl.availableListing);
router.get('/countAvailable', listingsCtrl.countAvailable);
router.get('/shortAvailable', listingsCtrl.getAvailableSummary);
router.get('/shortAll', listingsCtrl.getAllSummary);
//NEW
// router.get('/new', listingsCtrl.newListing)
//DELETE
router.delete('/:id', ensureLoggedIn, listingsCtrl.deleteListing)
//UPDATE
router.put('/:id', ensureLoggedIn, listingsCtrl.updateListing);
//CREATE
router.post('/new', ensureLoggedIn, listingsCtrl.createListing)
//PHOTOS
router.post('/photos', ensureLoggedIn, upload.single('photo'), listingsCtrl.uploadPhoto)
router.post('/photos/delete', ensureLoggedIn, listingsCtrl.deletePhoto)
//EDIT
// router.get("/:id/edit",listingsCtrl.showListing)
//SHOW
// GET /api/items/:id
router.get('/:id', listingsCtrl.showListing);



module.exports = router;