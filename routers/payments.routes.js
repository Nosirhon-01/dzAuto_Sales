import { Router } from "express";
import { generatePayments, searchPayments } from "../controllers/payments.controller.js";

const router = Router();

router.post("/generate/:orderId", generatePayments);
router.get("/search", searchPayments);

export default router;
