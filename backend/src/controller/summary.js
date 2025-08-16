const connection = require('../databases/connection.js')
const Merek = connection.models.Merek
const Product = connection.models.Product

const getSummary = async (req, res) => {
    const productsCount = (await Product.findAndCountAll()).count
    const merekCount = (await Merek.findAndCountAll()).count
    return res.status(200).json({productsCount, merekCount})
}

module.exports = {
    getSummary
}