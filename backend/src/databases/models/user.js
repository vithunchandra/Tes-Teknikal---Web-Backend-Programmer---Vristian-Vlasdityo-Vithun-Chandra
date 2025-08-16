"use strict"
const { DataTypes, Model } = require("sequelize")
module.exports = (connection) => {
    class User extends Model{
        static associate(models){
        }
    }

    User.init(
        {
            userId: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            username: DataTypes.STRING,
            password: DataTypes.STRING,
            role: DataTypes.ENUM(require('../../enum/role.js'))
        },
        {
            sequelize: connection
        }
    )
    return User
}