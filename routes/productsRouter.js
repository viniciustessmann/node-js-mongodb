const express = require('express');
const ProductsController = require('../controllers/ProductsController');
const router = express.Router()

router.get('/', ProductsController.getProducts);
router.post('/', ProductsController.createProduct);

module.exports = router