const express = require('express');
const router = express.Router();
const orderController = require('./orders-controller')



// getting all products
router.get('/', orderController.getAllOrders)


module.exports = router



