const express = require('express')
const router = express.Router()

const {createProduct, getProducts, getProduct, updateProduct, deleteProduct, filterProduct} = require('../controller/product.js')

router.post("/createPostProduct", createProduct)
router.get("/products", getProducts)
router.get("/products/filter", filterProduct)
router.get("/products/:id", getProduct)
router.put("/products/:id", updateProduct)
router.delete("/products/:id", deleteProduct)


module.exports = router