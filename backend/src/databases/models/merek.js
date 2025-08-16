"use strict"
const { DataTypes, Model } = require("sequelize")
module.exports = (connection) => {
    class Merek extends Model{
        static associate(models){
        }
    }

    Merek.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            name: DataTypes.STRING,
            deskripsi: DataTypes.STRING,
        },
        {
            sequelize: connection,
            tableName: 'merek',
            freezeTableName: true,
            timestamps: false
        }
    )
    return Merek
}