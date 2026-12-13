export default (db) => {
  // BEGIN (write your solution here)
  return new Promise((resolve, reject) => {
    db.run(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        price REAL NOT NULL
      )
    `, (error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
  // END
};
