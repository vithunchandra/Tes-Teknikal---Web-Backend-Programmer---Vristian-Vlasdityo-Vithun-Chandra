const { Op, Sequelize } = require('sequelize')
const connection = require('../databases/connection.js')
const Merek = connection.models.Merek
const Product = connection.models.Product

const createProduct = async (req, res) => {
    const {name, price, stock, deskripsi, merekId} = req.body
    if(!name || !price || !stock || !deskripsi || name.includes(' ')){
        return res.status(401).json({message: "Data invalid"})
    }
    const isExist = await Product.findOne({
        where: {name}
    })
    if(isExist){
        return res.status(401).json({message: "Product sudah terdaftar"})
    }
    const t = await connection.transaction()
    try{
        const product = await Product.create({
            name, price, stock, deskripsi, merekId
        }, {transaction: t})
        await t.commit()
        return res.status(201).json({message: "Product berhasil dibuat"})
    }catch(error){
        await t.rollback()
        console.log(error)
        return res.status(500).json({message: "Server failed"})
    }
}

const getProducts = async (req, res) => {
    let {limit, offset, sorting, orderBy} = req.query
    let result = {}
    let newLimit = -1
    let newOffset = -1
    if(!limit || !offset || !sorting || (sorting !== "asc" && sorting !== "desc")){
        return res.status(401).json({message: "Query Invalid"})
    }
    
    orderBy = orderBy ? orderBy : "id"
    const products = await Product.findAll(
        {
            where: {deleteAt: null},
            include: Merek,
            limit, offset,
            order: [
                [orderBy, sorting]
            ]
        }
    )
    newOffset = products.length + parseInt(offset)
    result.products = products
    result.limit = limit
    result.offset = newOffset
    return res.status(200).json({...result})
}

const getProduct = async (req, res) => {
    console.log("get")

    const {id} = req.params
    const product = await Product.findOne({where: {id, deleteAt: null}, include: Merek})
    if(!product){
        return res.status(500).json({message: "id tidak ada didalam database"})
    }
    return res.status(200).json({product})
}

const updateProduct = async (req, res) => {
    console.log("put")

    const {id} = req.params
    const {name, price, stock, deskripsi, merekId} = req.body
    if(name){
        const isProductWithSameNameExist = await Product.findOne({where: {name}})

        console.log(id, name)
        if(isProductWithSameNameExist){
            return res.status(401).json({message: "Product dengan name yang diinputkan sudah ada"})
        }
    }
    
    let product = await Product.findOne({where: {id}})
    if(!product){
        return res.status(500).json({message: "id tidak ada didalam database"})
    }
    const t = await connection.transaction()
    try{
        product.name = name ? name : product.name
        product.price = price ? price : product.price
        product.deskripsi = deskripsi ? deskripsi : product.deskripsi
        product.stock = stock ? stock : product.stock
        product.merekId = merekId ? merekId : null
        await product.save({transaction: t})
        await t.commit()
        return res.status(201).json({product, message: "Product berhasil diupdate"})
    }catch(error){
        await t.rollback()
        console.log(error)
        return res.status(500).json({message: "Server failed"})
    }
}

const deleteProduct = async (req, res) => {
    const {id} = req.params
    const product = await Product.findOne({where: {id}})
    if(!product){
        return res.status(404).json({message: "id tidak ada didalam database"})
    }
    const t = await connection.transaction()

    try{
        product.deleteAt = new Date()
        await product.save({transaction: t})
        await t.commit()
        return res.status(201).json({message: `Berhasil delete product ${product.name}`})
    }catch(error){
        await t.rollback()
        console.log(error)
        return res.status(500).json({message: "Server failed"})
    }
}

const filterProduct = async (req, res) => {
    const {name, deskripsi, minRangeStock, maxRangeStock, minRangePrice, maxRangePrice} = req.query
    const filter = []
    if(name){
        filter.push({
            name: {
                [Op.like]: `%${name}%`
            }
        })
    }
    if(deskripsi){
        filter.push({
            deskripsi: {
                [Op.like]: `%${deskripsi}%`
            }
        })
    }
    if(minRangeStock && maxRangeStock){
        filter.push({
            stock: {
                [Op.between]: [minRangeStock, maxRangeStock]
            }
        })
    }else if(minRangeStock){
        filter.push({
            stock: {
                [Op.gte]: minRangeStock
            }
        })
    }else if(maxRangeStock){
        filter.push({
            stock: {
                [Op.lte]: maxRangeStock
            }
        })
    }

    console.log(filter)
    const products = await Product.findAll({
        where: {
            [Op.and]: filter
        }
    })

    if(!minRangePrice && !maxRangePrice){
        return res.status(200).json({products})
    }
    let finalProducts = []
    for(const product of products){
        const price = parseInt(product.price)
    console.log(maxRangePrice, price)

        if(minRangePrice && maxRangePrice && price >= minRangePrice && price <= maxRangePrice){
            finalProducts.push(product)
        }else if(minRangePrice && price >= minRangePrice && !maxRangePrice){
            finalProducts.push(product)
        }else if(maxRangePrice && price <= maxRangePrice && !minRangePrice){
            finalProducts.push(product)
        }
    }

    return res.status(200).json({products: finalProducts})
}

module.exports = {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct,
    filterProduct
}