import _ from "lodash";
import fastify from "fastify";
import getUsers from "./utils.js";

export default () => {
  const app = fastify();

  const users = getUsers();

  // BEGIN (write your solution here)
  app.get("/users", async (req) => {
    const page = positiveInteger(req.query.page, 1);
    const per = positiveInteger(req.query.per, 5);
    const start = (page - 1) * per;
    return users.slice(start, start + per);
  });
  // END

  return app;
};
