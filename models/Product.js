const connectToDatabase  = require('../db/conn')

class Product {

    constructor(title, price, description) {
        this.title = title
        this.price = price
        this.description = description
    }

    async save() {

        const db = await connectToDatabase();
        const product = db.collection('products').insertOne({
            title: this.title,
            price: this.price,
            description: this.description
        })
    }

    static async getProducts() {
        const db = await connectToDatabase();
        const products = db.collection('products').find().toArray()
        return products
    }
}

module.exports = Product 