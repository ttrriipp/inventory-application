const { Router } = require("express");
const router = Router();
const db = require("../db/queries");

router.get("/", async (req, res) => {
  const ingredients = await db.getAllIngredients();
  res.render("index", {
    title: "Coffee Shop Inventory",
    ingredients: ingredients,
  });
});

module.exports = router;
