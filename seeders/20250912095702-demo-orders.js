'use strict';

const orders = require("../src/orders/orders")

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) =>{
    return queryInterface.bulkInsert('Orders', orders)
  },

  down: (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Orders', null, {})
  }
};
