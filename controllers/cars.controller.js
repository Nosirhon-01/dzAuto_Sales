import pool from "../db.js";

export const getCars = (req, res) => {
  pool.query("SELECT * FROM cars", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

export const createCar = (req, res) => {
  const { name, brand, price } = req.body;

  pool.query(
    "INSERT INTO cars(name, brand, price) VALUES (?,?,?)",
    [name, brand, price],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Car created" });
    }
  );
};
