import { Router } from "express";
import { createOrder, getOrders } from "../controllers/order.controller.js";

const router = Router();

// Buyurtma yaratish
router.post("/create_order", createOrder);

// Barcha buyurtmalarni olish
router.get("/get_orders", getOrders);

export default router;
