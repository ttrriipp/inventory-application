const pool = require("../pool");

async function getAllIngredients() {
  const { rows } = await pool.query("SELECT * FROM ingredients");
  return rows;
}

async function getIngredient(id) {
  const { rows } = await pool.query("SELECT * FROM ingredients WHERE id = $1", [
    id,
  ]);
  return rows[0];
}

async function insertIngredient(ingredient) {
  // get the columns of the ingredient except the id
  const ingredientFields = Object.keys(ingredient).filter(
    (value) => value !== "id",
  );
  const columns = ingredientFields.join(", ");

  // get an array of values for the dependency of query
  const { id, ...ingredientValues } = ingredient;
  const ingredientValuesArray = Object.values(ingredientValues);

  // dynamically add placeholders based on the length of the array
  const placeholders = ingredientValuesArray
    .map((_, i) => `$${i + 1}`)
    .join(", ");
  const query = `INSERT INTO ingredients (${columns}) VALUES (${placeholders})`;

  await pool.query(query, ingredientValuesArray);
}

async function updateIngredient(ingredient) {
  await pool.query(
    "UPDATE ingredients SET name = $1, category = $2, quantity_in_stock = $3, " +
      "unit_of_measurement = $4, alert_treshold = $5, cost_per_unit = $6 " +
      "WHERE id = $7",
    [
      ingredient.name,
      ingredient.category,
      ingredient.quantity_in_stock,
      ingredient.unit_of_measurement,
      ingredient.alert_treshold,
      ingredient.cost_per_unit,
      ingredient.id,
    ],
  );
}

async function deleteIngredient(id) {
  await pool.query("DELETE FROM ingredients WHERE id = $1", [id]);
}

async function isIngredientBeingUsed(id) {
  const { rows } = await pool.query(
    "SELECT * FROM recipes WHERE ingredient_id = $1",
    [id],
  );
  if (rows) return true;
  else return false;
}

module.exports = {
  getAllIngredients,
  getIngredient,
  insertIngredient,
  updateIngredient,
  deleteIngredient,
  isIngredientBeingUsed,
};
