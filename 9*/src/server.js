import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import formbody from "@fastify/formbody";
import yup from "yup";
import { generateId } from "./utils.js";

export default async () => {
  const app = fastify();

  const articles = [];

  await app.register(view, { engine: { pug } });
  await app.register(formbody);

  app.get("/", (req, res) => res.view("src/views/index"));

  app.get("/articles", (req, res) => {
    res.view("src/views/articles/index", { articles });
  });

  // BEGIN (write your solution here)
  const articleSchema = yup.object({
    title: yup.string().trim()
      .required("Название не должно быть короче двух символов")
      .min(2, "Название не должно быть короче двух символов"),
    text: yup.string().trim()
      .required("Статья должна быть не короче 10 символов")
      .min(10, "Статья должна быть не короче 10 символов"),
  });

  app.get("/articles/new", (req, res) =>
    res.view("src/views/articles/new", { article: {}, errors: [] })
  );

  app.post("/articles", (req, res) => {
    const { title, text } = req.body ?? {};
    const article = {
      title: typeof title === "string" ? title : "",
      text: typeof text === "string" ? text : "",
    };

    let validated;
    try {
      validated = articleSchema.validateSync(article, { abortEarly: false });
    } catch (error) {
      if (!(error instanceof yup.ValidationError)) {
        throw error;
      }
      return res.code(422).view("src/views/articles/new", { article, errors: error.errors });
    }

    if (articles.some((item) => item.title === validated.title)) {
      return res.code(422).view("src/views/articles/new", {
        article,
        errors: ["Статья с таким названием уже существует"],
      });
    }

    articles.push({ ...validated, id: generateId() });
    return res.redirect("/articles");
  });
  // END

  app.get("/articles/:id", (req, res) => {
    const article = articles.find(({ id }) => id === req.params.id);

    if (!article) {
      return res.status(404).send("article not found");
    }

    return res.view("src/views/articles/show", { article });
  });

  return app;
};
