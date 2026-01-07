import express from "express";

import carsRouter from "./routers/cars.routes.js";
import customersRouter from "./routers/customers.routes.js";
import ordersRouter from "./routers/orders.routes.js";
import paymentsRouter from "./routers/payments.routes.js";

const app = express();
app.use(express.json());

app.use("/cars", carsRouter);
app.use("/customers", customersRouter);
app.use("/orders", ordersRouter);
app.use("/payments", paymentsRouter);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
