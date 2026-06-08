const { Router } = require("express");
const router = Router();
const db = require("../db/queries");

router.get("/", async (req, res) => {
  const ingredients = await db.getAllIngredients();
  const menuItems = await db.getAllMenuItems();
  const recipes = await db.getAllRecipes();

  const groupedRecipes = recipes.reduce((group, recipe) => {
    const menuItemName = recipe.menu_item_name;
    if (!group[menuItemName]) group[menuItemName] = [];
    group[menuItemName].push(recipe);
    return group;
  }, {});

  console.log(groupedRecipes);

  res.render("index", {
    title: "Coffee Shop Inventory",
    ingredients: ingredients,
    items: menuItems,
    recipes: groupedRecipes,
  });
});

module.exports = router;
