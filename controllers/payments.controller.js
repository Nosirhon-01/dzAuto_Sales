    import pool from "../db.js";

export const generatePayments = (req, res) => {
  const { orderId } = req.params;

  pool.query(
    `INSERT INTO payments(order_id, amount, due_date)
     SELECT id, monthly_payment,
     DATE_ADD(start_date, INTERVAL n MONTH)
     FROM orders
     JOIN (
       SELECT 1 n UNION SELECT 2 UNION SELECT 3
       UNION SELECT 4 UNION SELECT 5 UNION SELECT 6
     ) nums
     WHERE id=? AND n <= months`,
    [orderId],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Payments generated" });
    }
  );
};

export const searchPayments = (req, res) => {
  let sql = `
    SELECT customers.full_name, cars.name AS car,
           payments.amount, payments.due_date, payments.status
    FROM payments
    JOIN orders ON payments.order_id = orders.id
    JOIN customers ON orders.customer_id = customers.id
    JOIN cars ON orders.car_id = cars.id
    WHERE 1=1
  `;

  if (req.query.late === "true") {
    sql += " AND payments.status='UNPAID' AND payments.due_date < CURDATE()";
  }

  pool.query(sql, (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};
