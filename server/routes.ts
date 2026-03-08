import express, { Request, Response, Router } from "express";
import { getNews, getNewsBySlug, addNews } from "./data/newsService";

const router: Router = express.Router();

// ========== INDEX ==========
router.get("/", (req: Request, res: Response): void => {
  const articles = getNews();
  res.render("index", { title: "Nieuws Overzicht", articles });
});

// ========== ADD (GET - formulier) ==========
router.get("/add", (req: Request, res: Response): void => {
  res.render("add", { title: "Artikel toevoegen" });
});

// ========== ADD (POST - verwerking) ==========
router.post("/add", (req: Request, res: Response): void => {
  const { title, content, date } = req.body;

  if (!title || !content || !date) {
    res.status(400).render("add", {
      title: "Artikel toevoegen",
      error: "Alle velden zijn verplicht.",
    });
    return;
  }

  addNews({ title: String(title), content: String(content), date: String(date) });
  res.redirect("/");
});

// ========== DETAIL ==========
router.get("/:slug", (req: Request, res: Response): void => {
  const rawSlug = req.params.slug;
  const slug: string = Array.isArray(rawSlug) ? rawSlug[0] : rawSlug;
  const article = getNewsBySlug(slug);

  if (!article) {
    res.status(404).render("404", { title: "Pagina niet gevonden" });
    return;
  }

  res.render("detail", { title: article.title, article });
});

export default router;
