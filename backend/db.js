const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "ngo_db",
  password: "vinay",
  port: 5433
});

module.exports = pool;