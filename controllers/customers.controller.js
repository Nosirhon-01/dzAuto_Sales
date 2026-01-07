import pool from "../db.js";

export const getCustomers = (req, res) => {
  pool.query("SELECT * FROM customers", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

export const createCustomer = (req, res) => {
  const { full_name, phone } = req.body;

  pool.query(
    "INSERT INTO customers(full_name, phone) VALUES (?,?)",
    [full_name, phone],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Customer created" });
    }
  );
};
