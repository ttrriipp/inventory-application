const { Router } = require("express");
const menuItemsController = require("../controllers/menuItemsController");
const menuItemsRouter = Router();

menuItemsRouter.get("/create", menuItemsController.createMenuItemsGet);
menuItemsRouter.post("/create", menuItemsController.createMenuItemsPost);
menuItemsRouter.get("/:id/edit", menuItemsController.updateMenuItemsGet);
menuItemsRouter.post("/:id/edit", menuItemsController.updateMenuItemsPost);
menuItemsRouter.post("/delete", menuItemsController.deleteMenuItemPost);

module.exports = menuItemsRouter;
