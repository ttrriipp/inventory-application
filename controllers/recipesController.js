const db = require("../db/queries");
const { body, validationResult, matchedData } = require("express-validator");

const validateRecipe = [
  body("menu_item_id").notEmpty().withMessage("Menu item is required"),
  body("ingredient_id").notEmpty().withMessage("ingrediet is required"),
  body("amount_required")
    .trim()
    .notEmpty()
    .withMessage("amount required required")
    .isFloat({ min: 0 })
    .withMessage("amount required must be positive number"),
];

async function createRecipesGet(req, res) {
  const menuItems = await db.getAllMenuItems();
  const ingredients = await db.getAllIngredients();
  res.render("recipes/create", {
    title: "Add Recipe",
    menuItems: menuItems,
    ingredients: ingredients,
  });
}

const createRecipesPost = [
  validateRecipe,
  async (req, res) => {
    const menuItems = await db.getAllMenuItems();
    const ingredients = await db.getAllIngredients();
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("recipes/create", {
        title: "Add Recipe",
        menuItems: menuItems,
        ingredients: ingredients,
        errors: errors.array(),
      });
    }
    await db.insertRecipe(matchedData(req));
    res.redirect("/");
  },
];

async function updateRecipesGet(req, res) {
  const recipe = await db.getRecipe(req.params.id);
  const menuItems = await db.getAllMenuItems();
  const ingredients = await db.getAllIngredients();
  await res.render("recipes/edit", {
    title: "Edit Recipes",
    menuItems: menuItems,
    ingredients: ingredients,
    recipe: recipe,
  });
}

const updateRecipesPost = [
  validateRecipe,
  async (req, res) => {
    const errors = validationResult(req);
    const menuItems = await db.getAllMenuItems();
    const ingredients = await db.getAllIngredients();
    const recipe = await db.getRecipe(req.params.id);
    if (!errors.isEmpty()) {
      return res.status(400).render("recipes/edit", {
        title: "Edit Recipe",
        menuItems: menuItems,
        ingredients: ingredients,
        recipe: recipe,
        errors: errors.array(),
      });
    }
    await db.updateRecipe({ id: recipe.id, ...matchedData(req) });
    res.redirect("/");
  },
];

async function deleteRecipesPost(req, res) {
  await db.deleteRecipe(req.body.itemId);
  res.redirect("/");
}

module.exports = {
  createRecipesGet,
  createRecipesPost,
  updateRecipesGet,
  updateRecipesPost,
  deleteRecipesPost,
};
