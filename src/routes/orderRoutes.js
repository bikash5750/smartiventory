// routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { createOrderValidator } = require('../validators/orderValidators');

router.get('/', orderController.getAllOrders);
router.get('/:id', orderController.getOrderById);
router.post('/', createOrderValidator, orderController.createOrder);

module.exports = router;