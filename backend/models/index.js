const User = require("./User");
const Recipe = require("./Recipe");

User.hasMany(Recipe);
Recipe.belongsTo(User);

module.exports = {
    User,
    Recipe
};