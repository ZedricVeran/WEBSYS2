// Importing datatypes
const {DataTypes} = require("sequelize")

// importing sequelize from different file
const sequelize = require("../database/db")
const customer = require('./customers')

// creation of model
const Customer = sequelize.define(customer, {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
    },
    firstName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
    },
    gender: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    createdAt: {
        type: DataTypes.DATE,
    },
    birthday:{
        type: DataTypes.DATE
    }
});

module.exports = Customer

