const express = require('express');
const router = express.Router();
const { 
  createOrder, 
  getMyOrders 
} = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware'); // Auth middleware

router.post('/', protect, createOrder); // Protected route
router.get('/my-orders', protect, getMyOrders); // Protected route

module.exports = router;