"use strict"
const { DataTypes, Model } = require("sequelize")
module.exports = (connection) => {
    class Product extends Model{
        static associate(models){
            Product.belongsTo(models.Merek, {foreignKey: {
                name: 'merekId',
                allowNull: true
            },})
        }
    }

    Product.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            name: DataTypes.STRING,
            price: DataTypes.STRING,
            stock: DataTypes.INTEGER,
            deskripsi: DataTypes.STRING,
            deleteAt: {
                type: DataTypes.DATE,
                allowNull: true
            }
        },
        {
            sequelize: connection,
            tableName: 'products',
            timestamps: false,
        }
    )
    return Product
}