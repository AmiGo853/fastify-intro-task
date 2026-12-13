import _ from "lodash";

export default (app) => {
  const posts = [];

  // для этого упражнения этого достаточно, но в реальных упражнениях так делать не надо:
  const generateId = () => (posts.length + 1).toString();

  app.get("/posts/:id", (req, res) => {
    const post = posts.find(({ id }) => id === req.params.id);

    if (!post) {
      res.status(404).send("Post not found");
      return;
    }
    res.view("src/views/posts/show", { post });
  });

  app.get("/posts", (req, res) => {
    let page = parseInt(req.query.page || 1, 10);
    const per = 5;
    const chunked = _.chunk(posts, per);
    page = page < 0 ? 1 : page;
    const previousPage = page === 1 ? 1 : page - 1;
    const nextPage = page > chunked.length ? chunked.length : page + 1;

    const data = {
      posts: page <= chunked.length ? chunked[page - 1] : [],
      page,
      previousPage,
      nextPage,
    };

    res.view("src/views/posts/index", data);
  });

  app.post("/posts", (req, res) => {
    const post = {
      title: req.body.title,
      body: req.body.body,
      id: generateId(),
    };

    posts.push(post);

    res.redirect("/posts");
  });

  // BEGIN (write your solution here)
  app.get("/posts/new", (req, res) => {
    return res.view("src/views/posts/new", {
      post: {},
      errors: [],
    });
  });

  app.post("/posts/:id", (req, res) => {
    const post = posts.find(({ id }) => id === req.params.id);
    if (!post) {
      return res.code(404).send("Post not found");
    }

    const { title, body } = req.body ?? {};
    const updatedPost = {
      title: typeof title === "string" ? title : "",
      body: typeof body === "string" ? body : "",
    };

    const errors = [];
    if (!updatedPost.title.trim()) {
      errors.push("Укажите название поста");
    }
    if (!updatedPost.body.trim()) {
      errors.push("Введите текст поста");
    }

    if (errors.length > 0) {
      return res.code(422).view("src/views/posts/edit", {
        post: { ...updatedPost, id: post.id },
        errors,
      });
    }

    Object.assign(post, updatedPost);
    return res.redirect("/posts");
  });
  // END
};
