const db = require("../db/queries");
const { body, validationResult, matchedData } = require("express-validator");

const validateIngredients = [
  body("name").trim().notEmpty().withMessage(`Name must not be empty`),
  body("category")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage(`Category must only be 100 letters maximum`),
  body("quantity_in_stock")
    .optional({ values: "falsy" })
    .trim()
    .isFloat({ min: 0 })
    .withMessage("Quantity in stock must be positive number"),
  body("unit_of_measurement")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ min: 0, max: 100 })
    .withMessage(`Unit of measurement must only be 10 letters maximum`),
  body("alert_treshold")
    .optional({ values: "falsy" })
    .trim()
    .isFloat({ min: 0 })
    .withMessage("Alert treshold must be positive number"),
  body("cost_per_unit")
    .trim()
    .notEmpty()
    .withMessage(`Cost per unit is required`)
    .isFloat({ min: 0 })
    .withMessage("Alert treshold must be positive number"),
  ,
];

async function createIngredientsGet(req, res) {
  res.render("ingredients/create", { title: "Add Ingredient" });
}

const createIngredientsPost = [
  validateIngredients,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("ingredients/create", {
        title: "Add Ingredient",
        errors: errors.array(),
      });
    }
    await db.insertIngredient(matchedData(req));
    res.redirect("/");
  },
];

async function updateIngredientsGet(req, res) {
  const ingredient = await db.getIngredient(req.params.id);
  await res.render("ingredients/edit", {
    title: "Edit Ingredient",
    ingredient: ingredient,
  });
}

const updateIngredientsPost = [
  validateIngredients,
  async (req, res) => {
    const errors = validationResult(req);
    const ingredient = await db.getIngredient(req.params.id);
    if (!errors.isEmpty()) {
      return res.status(400).render("ingredients/edit", {
        title: "Edit Ingredient",
        ingredient: ingredient,
        errors: errors.array(),
      });
    }
    await db.updateIngredient({ id: ingredient.id, ...matchedData(req) });
    res.redirect("/");
  },
];

async function deleteIngredientPost(req, res) {
  if (db.isIngredientBeingUsed(req.body.ingredientId)) {
    throw new Error("cannot delete ingredient being used in recipe");
  }

  await db.deleteIngredient(req.body.ingredientId);
  res.redirect("/");
}

module.exports = {
  createIngredientsGet,
  createIngredientsPost,
  updateIngredientsGet,
  updateIngredientsPost,
  deleteIngredientPost,
};
