'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('products', {
      id: {
        type: Sequelize.INTEGER({length: 5}),
        primaryKey: true,
        autoIncrement: true
      },
      name: Sequelize.STRING,
      price: Sequelize.STRING,
      stock: Sequelize.INTEGER,
      deskripsi: Sequelize.STRING,
      merekId: {
        type: Sequelize.DataTypes.INTEGER,
        references: {
          model: {
            tableName: 'merek',
          },
          key: 'id',
        },
        allowNull: true,
      },
      deleteAt: {
        type: Sequelize.DATE,
        allowNull: true
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('products');
  }
};
