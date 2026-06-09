#! /usr/bin/env node

const { Client } = require("pg");

const SQL = `
DROP TABLE IF EXISTS recipes, menu_items, ingredients CASCADE;

CREATE TABLE IF NOT EXISTS ingredients(
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  quantity_in_stock DECIMAL(10, 2) DEFAULT 0.00,
  unit_of_measurement VARCHAR(20),
  alert_treshold DECIMAL(10, 2) DEFAULT 0.00,
  cost_per_unit DECIMAL(10, 2) NOT NULL
);

CREATE TABLE IF NOT EXISTS menu_items (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  base_price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS recipes (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  menu_item_id INT,
  ingredient_id INT,
  amount_required DECIMAL(10, 3) NOT NULL,
  FOREIGN KEY (menu_item_id) REFERENCES menu_items(id),
  FOREIGN KEY (ingredient_id) REFERENCES ingredients(id)
);

INSERT INTO ingredients (name, category, quantity_in_stock, unit_of_measurement, alert_treshold, cost_per_unit) 
VALUES
  ('Espresso Beans', 'Dry Goods', 25.00, 'kg', 5.00, 18.50),
  ('Whole Milk', 'Dairy', 40.00, 'L', 10.00, 2.10),
  ('Vanilla Syrup', 'Flavoring', 12.00, 'L', 3.00, 6.50),
  ('All-Purpose Flour', 'Dry Goods', 50.00, 'kg', 10.00, 1.20),
  ('Butter', 'Dairy', 15.00, 'kg', 3.00, 8.00),
  ('Eggs', 'Produce', 120.00, 'pcs', 24.00, 0.25);

INSERT INTO menu_items (name, base_price, category) 
VALUES
  ('Vanilla Latte', 4.50, 'Beverage'),
  ('Double Espresso', 3.00, 'Beverage'),
  ('Butter Croissant', 3.75, 'Pastry');

INSERT INTO recipes (menu_item_id, ingredient_id, amount_required) 
VALUES
  -- Vanilla Latte Recipe (Item 1)
  (1, 1, 0.018),  -- Requires 0.018 kg (18g) of Espresso Beans
  (1, 2, 0.250),  -- Requires 0.25 L (250ml) of Whole Milk
  (1, 3, 0.030),  -- Requires 0.03 L (30ml) of Vanilla Syrup
  
  -- Double Espresso Recipe (Item 2)
  (2, 1, 0.018),  -- Requires 0.018 kg of Espresso Beans
  
  -- Butter Croissant Recipe (Item 3)
  (3, 4, 0.150),  -- Requires 0.15 kg (150g) of Flour
  (3, 5, 0.050),  -- Requires 0.05 kg (50g) of Butter
  (3, 6, 1.000);  -- Requires 1 pc of Egg
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.env.DB_URL,
    ssl: {
      rejectUnauthorized: false,
    },
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
