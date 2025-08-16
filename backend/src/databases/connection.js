const { Sequelize } = require('sequelize')
const config = require('../config/config.js')

const connection = new Sequelize(
    config.database, config.username, config.password,
    {
        host: config.host,
        dialect: config.dialect
    }
)

const models = [
    require('./models/user.js'),
    require('./models/merek.js'),
    require('./models/product.js')
]

const initiateModels = []

for(const model of models){
    initiateModels.push(model(connection))
}

for(const model of initiateModels){
    if(model.associate){
        model.associate(connection.models)
    }
}

module.exports = connection