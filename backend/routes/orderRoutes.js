const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const auth = require('../middleware/authMiddleware');

// Place a new order
router.post('/', auth, orderController.createOrder);
// Get current user's orders
router.get('/my-orders', auth, orderController.getMyOrders);

module.exports = router;