const express = require('express');
const router = express.Router();
const foodController = require('../controllers/foodController');
const orderController = require('../controllers/orderController');
const userController = require('../controllers/userController');
const auth = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');

// Admin food CRUD
router.post('/food', auth, admin, foodController.createFood);
router.put('/food/:id', auth, admin, foodController.updateFood);
router.delete('/food/:id', auth, admin, foodController.deleteFood);

// Admin: view all users
router.get('/users', auth, admin, userController.getAllUsers);

// Admin: view/manage all orders
router.get('/orders', auth, admin, orderController.getAllOrders);

module.exports = router;