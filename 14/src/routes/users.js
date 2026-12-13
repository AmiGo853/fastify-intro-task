import { generateToken, buildIdGenerator } from "../utils.js";

export default (app) => {
  const users = [];

  const generateId = buildIdGenerator();

  app.get("/users/new", (req, res) => res.view("src/views/users/new"));

  // BEGIN (write your solution here)
  app.post("/users", (req, res) => {
    const { firstName, lastName, email } = req.body ?? {};
    if (![firstName, lastName, email].every((value) => typeof value === "string")) {
      return res.code(400).send("Укажите имя, фамилию и email");
    }

    const user = { id: generateId(), firstName, lastName, email, token: generateToken() };
    users.push(user);

    return res
      .setCookie("token", user.token, { path: "/", httpOnly: true, sameSite: "lax" })
      .redirect("/users/" + user.id);
  });

  app.get("/users/:id", (req, res) => {
    const user = users.find(({ id }) => id === req.params.id);
    if (!user || req.cookies.token !== user.token) {
      return res.code(404).send("User not found");
    }

    return res.view("src/views/users/show", { user });
  });
  // END
};
