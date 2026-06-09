const db = require("../db/queries");
const { body, validationResult, matchedData } = require("express-validator");

const validateMenuItems = [
  body("name").trim().notEmpty().withMessage(`Name must not be empty`),
  body("base_price")
    .trim()
    .notEmpty()
    .withMessage("Base price is required")
    .isFloat({ min: 0 })
    .withMessage("Base price must be positive number"),
  body("category")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage(`Category must only be 100 letters maximum`),
];

async function createMenuItemsGet(req, res) {
  res.render("menu-items/create", { title: "Add Menu Item" });
}

const createMenuItemsPost = [
  validateMenuItems,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("menu-items/create", {
        title: "Add Menu Items",
        errors: errors.array(),
      });
    }
    await db.insertMenuItem(matchedData(req));
    res.redirect("/");
  },
];

async function updateMenuItemsGet(req, res) {
  const item = await db.getMenuItem(req.params.id);
  await res.render("menu-items/edit", {
    title: "Edit Menu Item",
    item: item,
  });
}

const updateMenuItemsPost = [
  validateMenuItems,
  async (req, res) => {
    const errors = validationResult(req);
    const item = await db.getMenuItem(req.params.id);
    if (!errors.isEmpty()) {
      return res.status(400).render("menu-items/edit", {
        title: "Edit Menu Item",
        item: item,
        errors: errors.array(),
      });
    }
    await db.updateMenuItem({ id: item.id, ...matchedData(req) });
    res.redirect("/");
  },
];

async function deleteMenuItemPost(req, res) {
  if (db.isMenuItemBeingUsed(req.body.itemId)) {
    throw new Error("cannot delete menu item being used in recipe");
  }

  await db.deleteMenuItem(req.body.itemId);
  res.redirect("/");
}

module.exports = {
  createMenuItemsGet,
  createMenuItemsPost,
  updateMenuItemsGet,
  updateMenuItemsPost,
  deleteMenuItemPost,
};
