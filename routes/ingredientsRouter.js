const { Router } = require("express");
const ingredientsController = require("../controllers/ingredientsController");
const ingredientsRouter = Router();

ingredientsRouter.get("/create", ingredientsController.createIngredientsGet);
ingredientsRouter.post("/create", ingredientsController.createIngredientsPost);
ingredientsRouter.get("/:id/edit", ingredientsController.updateIngredientsGet);
ingredientsRouter.post(
  "/:id/edit",
  ingredientsController.updateIngredientsPost,
);
ingredientsRouter.post("/delete", ingredientsController.deleteIngredientPost);

module.exports = ingredientsRouter;
