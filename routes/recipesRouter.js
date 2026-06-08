const { Router } = require("express");
const recipesController = require("../controllers/recipesController");
const recipesRouter = Router();

recipesRouter.get("/create", recipesController.createRecipesGet);
recipesRouter.post("/create", recipesController.createRecipesPost);
recipesRouter.get("/:id/edit", recipesController.updateRecipesGet);
recipesRouter.post("/:id/edit", recipesController.updateRecipesPost);
recipesRouter.post("/delete", recipesController.deleteRecipesPost);

module.exports = recipesRouter;
