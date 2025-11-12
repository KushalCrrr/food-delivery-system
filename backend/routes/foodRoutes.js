const express = require('express');
const router = express.Router();
const foodController = require('../controllers/foodController');
const auth = require('../middleware/authMiddleware');

// Get all food items
router.get('/', foodController.getFoods);
// Get single food item
router.get('/:id', foodController.getFood);
// Create new food item (requires login)
router.post('/', auth, foodController.createFood);

module.exports = router;