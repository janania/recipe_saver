const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Recipe = sequelize.define("Recipe", {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },

    instagramUrl: {
        type: DataTypes.STRING,
        allowNull: false
    },

    ingredients: {
        type: DataTypes.JSON,
        allowNull: false
    },

    instructions: {
        type: DataTypes.JSON,
        allowNull: false
    }
});

module.exports = Recipe;