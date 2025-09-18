const Product = require('../models/Product')

module.exports = class ProductsController {
    static async getProducts(req, res) {

        const products = await Product.getProducts()

        console.log(products)

        res.json(products)
    }

    static createProduct(req, res) {
        const {title, price, description } = req.body;
        const product = new Product(title, price, description)
        product.save()
        res.json(product)
    }
}