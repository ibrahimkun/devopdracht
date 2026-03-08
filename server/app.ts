import express, { Application } from "express";
import path from "path";
import expressLayouts from "express-ejs-layouts";
import routes from "./routes";

const app: Application = express();
const PORT: number = parseInt(<string>process.env.PORT, 10) || 3000;

// EJS als template-engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Layouts
app.use(expressLayouts);
app.set("layout", "layouts/main");

// Statische bestanden
app.use(express.static(path.join(__dirname, "public")));

// Body-parser voor formulieren
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/", routes);

app.listen(PORT, () => {
  console.log(`Server draait op http://localhost:${PORT}`);
});
