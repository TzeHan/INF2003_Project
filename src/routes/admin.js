const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admincontroller');

const multer = require('multer');
const path = require('path');

const upload = multer({ dest: path.join(__dirname, '..', '..', 'public', 'images') });

router.get('/food/add',adminController.getFoodPage);

router.post('/food/add', upload.single('image'),adminController.addFood);

router.get('/movie/add', adminController.getCreateMoviePage);
router.post('/movie/add', upload.single('image'), adminController.createMovie);

router.get('/food/edit/:id',adminController.getFoodDetail)

router.post('/food/edit', upload.single('image'), adminController.updateFood);

router.get('/movie/edit/:id',adminController.getMovieDetail);

router.post('/movie/edit', upload.single('image'),adminController.updateMovie);

router.post('/movie/delete/:id', adminController.deleteMovie);

module.exports = router;