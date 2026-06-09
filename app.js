const express = require("express");
const app = express();
const path = require("node:path");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

const indexRouter = require("./routes/indexRouter");
const ingredientsRouter = require("./routes/ingredientsRouter");
const menuItemsRouter = require("./routes/menuItemsRouter");
const recipesRouter = require("./routes/recipesRouter");

app.use("/", indexRouter);
app.use("/ingredients", ingredientsRouter);
app.use("/menu-items", menuItemsRouter);
app.use("/recipes", recipesRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.send(err.message);
});

const PORT = 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Listening on port ${PORT}!`);
});
