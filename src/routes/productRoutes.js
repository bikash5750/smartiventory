// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { 
  createProductValidator, 
  updateProductValidator, 
  productIdValidator 
} = require('../validators/productValidators');


router.get('/', productController.getAllProducts);
console.log("hi bikash")
router.get('/:id', productIdValidator, productController.getProductById);
router.post('/', createProductValidator, productController.createProduct);
router.put('/:id', updateProductValidator, productController.updateProduct);
router.delete('/:id', productIdValidator, productController.deleteProduct);

module.exports = router;