export default (app, db) => {
  app.get("/products/new", (req, res) => {
    res.view("src/views/products/new");
  });

  // BEGIN (write your solution here)
    app.get("/products", (req, res) => {
    db.all("SELECT id, title FROM products ORDER BY id", (error, products) => {
      if (error) {
        return res.send(error);
      }

      return res.view("src/views/products/index", { products });
    });
  });

  app.get("/products/:id", (req, res) => {
    db.get(
      "SELECT id, title, description, price FROM products WHERE id = ?",
      [req.params.id],
      (error, product) => {
        if (error) {
          return res.send(error);
        }

        if (!product) {
          return res.code(404).send("Товар не найден");
        }

        return res.view("src/views/products/show", { product });
      }
    );
  });

  app.post("/products", (req, res) => {
    const { title, description, price } = req.body ?? {};
    const amount = typeof price === "number" || (typeof price === "string" && price.trim())
      ? Number(price)
      : NaN;

    if (typeof title !== "string" || typeof description !== "string" || !Number.isFinite(amount)) {
      return res.code(400).send("Укажите название, описание и числовую цену");
    }

    db.run(
      "INSERT INTO products (title, description, price) VALUES (?, ?, ?)",
      [title, description, amount],
      (error) => {
        if (error) {
          return res.send(error);
        }

        return res.redirect("/products");
      }
    );
  });
  // END
};
