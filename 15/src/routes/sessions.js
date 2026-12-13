import generateUsers, { decrypt } from "../utils.js";

export default (app) => {
  const users = generateUsers();

  // BEGIN (write your solution here)
  app.get("/sessions/new", (req, res) => res.view("src/views/sessions/new"));

  app.post("/sessions", async (req, res) => {
    const { username, password } = req.body ?? {};
    const user = users.find((item) => item.username === username);
    if (!user || typeof password !== "string" || decrypt(user.password) !== password) {
      return res.code(401).view("src/views/sessions/new", {
        username: typeof username === "string" ? username : "",
        error: "Wrong username or password",
      });
    }

    await req.session.regenerate();
    req.session.set("username", user.username);
    return res.redirect("/");
  });

  app.post("/sessions/delete", async (req, res) => {
    await req.session.destroy();
    return res.redirect("/");
  });
  // END
};
