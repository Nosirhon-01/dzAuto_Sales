import mysql from "mysql";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "password",
  database: "auto_sales",
  connectionLimit: 10
});

export default pool;
