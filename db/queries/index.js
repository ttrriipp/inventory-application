const ingredientsQueries = require("./ingredients");
const menuItemsQueries = require("./menuItems");
const recipesQueries = require("./recipes");

module.exports = {
  ...ingredientsQueries,
  ...menuItemsQueries,
  ...recipesQueries,
};
