const pool = require("../pool");

async function getAllRecipes() {
  const query =
    "SELECT r.id, m.name AS menu_item_name, i.name AS ingredient_name, r.amount_required, i.unit_of_measurement FROM recipes r JOIN menu_items m ON r.menu_item_id = m.id JOIN ingredients i ON r.ingredient_id = i.id";
  const { rows } = await pool.query(query);
  return rows;
}

async function getRecipe(id) {
  const { rows } = await pool.query("SELECT * FROM recipes WHERE id = $1", [
    id,
  ]);
  return rows[0];
}

async function insertRecipe(recipe) {
  // get the columns of the item except the id
  const recipeFields = Object.keys(recipe).filter((value) => value !== "id");
  const columns = recipeFields.join(", ");

  // get an array of values for the dependency of query
  const { id, ...recipeValues } = recipe;
  const recipeArray = Object.values(recipeValues);

  // dynamically add placeholders based on the length of the array
  const placeholders = recipeArray.map((_, i) => `$${i + 1}`).join(", ");

  const query = `INSERT INTO recipes (${columns}) VALUES (${placeholders})`;

  await pool.query(query, recipeArray);
}

async function updateRecipe(recipe) {
  await pool.query(
    "UPDATE recipes SET menu_item_id = $1, ingredient_id = $2, amount_required = $3 " +
      "WHERE id = $4",
    [
      recipe.menu_item_id,
      recipe.ingredient_id,
      recipe.amount_required,
      recipe.id,
    ],
  );
}

async function deleteRecipe(id) {
  await pool.query("DELETE FROM recipes WHERE id = $1", [id]);
}

module.exports = {
  getAllRecipes,
  getRecipe,
  insertRecipe,
  updateRecipe,
  deleteRecipe,
};
