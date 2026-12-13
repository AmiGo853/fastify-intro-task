import _ from "lodash";
import generatePosts from "../utils.js";

export default (app) => {
  const posts = generatePosts();

  // BEGIN (write your solution here)
  app.get("/posts/:id", (req, res) => {
    const post = posts.find(({ id }) => id === req.params.id);
    if (!post) {
      return res.code(404).send("Page not found");
    }

    return res.view("src/views/posts/show", { post });
  });

  app.get("/posts", (req, res) => {
    const requestedPage = Number(req.query.page);
    const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
    const perPage = 5;
    const start = (page - 1) * perPage;

    return res.view("src/views/posts/index", {
      posts: posts.slice(start, start + perPage),
      previousPage: page > 1 ? page - 1 : null,
      nextPage: start + perPage < posts.length ? page + 1 : null,
    });
  });
  // END
};
