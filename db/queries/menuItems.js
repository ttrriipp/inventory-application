const pool = require("../pool");

async function getAllMenuItems() {
  const { rows } = await pool.query("SELECT * FROM menu_items");
  return rows;
}

async function getMenuItem(id) {
  const { rows } = await pool.query("SELECT * FROM menu_items WHERE id = $1", [
    id,
  ]);
  return rows[0];
}

async function insertMenuItem(item) {
  // get the columns of the item except the id
  const menuItemFields = Object.keys(item).filter((value) => value !== "id");
  const columns = menuItemFields.join(", ");

  // get an array of values for the dependency of query
  const { id, ...menuItemValues } = item;
  const menuItemsArray = Object.values(menuItemValues);

  // dynamically add placeholders based on the length of the array
  const placeholders = menuItemsArray.map((_, i) => `$${i + 1}`).join(", ");

  const query = `INSERT INTO menu_items (${columns}) VALUES (${placeholders})`;

  await pool.query(query, menuItemsArray);
}

async function updateMenuItem(item) {
  await pool.query(
    "UPDATE menu_items SET name = $1, base_price = $2, category = $3 " +
      "WHERE id = $4",
    [item.name, item.base_price, item.category, item.id],
  );
}

async function deleteMenuItem(id) {
  await pool.query("DELETE FROM menu_items WHERE id = $1", [id]);
}

async function isMenuItemBeingUsed(id) {
  const { rows } = await pool.query(
    "SELECT * FROM recipes WHERE menu_item_id = $1",
    [id],
  );
  if (rows) return true;
  else return false;
}

module.exports = {
  getAllMenuItems,
  getMenuItem,
  insertMenuItem,
  updateMenuItem,
  deleteMenuItem,
  isMenuItemBeingUsed,
};
