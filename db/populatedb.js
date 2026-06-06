#! /usr/bin/env node

const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS ingredients(
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  quantity_in_stock DECIMAL(10, 2) DEFAULT 0.00,
  unit_of_measurement VARCHAR(20),
  alert_treshold DECIMAL(10, 2) DEFAULT 0.00,
  cost_per_unit DECIMAL(10, 2) NOT NULL
);

INSERT INTO ingredients (name, category, quantity_in_stock, unit_of_measurement, alert_treshold, cost_per_unit) 
VALUES
  ('Espresso Beans', 'Dry Goods', 25.00, 'kg', 5.00, 18.50),
  ('Whole Milk', 'Dairy', 40.00, 'L', 10.00, 2.10),
  ('Vanilla Syrup', 'Flavoring', 12.00, 'L', 3.00, 6.50),
  ('All-Purpose Flour', 'Dry Goods', 50.00, 'kg', 10.00, 1.20),
  ('Butter', 'Dairy', 15.00, 'kg', 3.00, 8.00),
  ('Eggs', 'Produce', 120.00, 'pcs', 24.00, 0.25);
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString:
      "postgresql://trip:420@localhost:5432/inventory_application",
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
