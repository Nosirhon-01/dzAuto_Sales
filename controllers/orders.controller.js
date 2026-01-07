import pool from "../db.js";

export const createOrder = (req, res) => {
  const { customer_id, car_id, months } = req.body;

  pool.query(
    "SELECT price FROM cars WHERE id=?",
    [car_id],
    (err, carRows) => {
      if (err) return res.status(500).json(err);

      const price = carRows[0].price;
      const initial = price * 0.2;
      const remaining = price - initial;

      const percent =
        months == 1 ? 0.15 :
        months == 3 ? 0.30 :
        0.55;

      const total = remaining + remaining * percent;
      const monthly = total / months;

      pool.query(
        `INSERT INTO orders
        (customer_id, car_id, total_price, initial_payment, remaining_price, months, monthly_payment, start_date)
        VALUES (?,?,?,?,?,?,?,CURDATE())`,
        [customer_id, car_id, total, initial, remaining, months, monthly],
        (err, result) => {
          if (err) return res.status(500).json(err);
          res.json({ order_id: result.insertId });
        }
      );
    }
  );
};
