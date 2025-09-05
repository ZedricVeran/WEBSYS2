const express = require('express');
const router = express.Router();
const customerController = require('./customers-controller')



// getting all products
router.get('/', customerController.getAllCustomers)


module.exports = router



