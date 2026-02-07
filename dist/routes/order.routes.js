import { Router } from "express";
import { createOrder, getOrders } from "../controllers/order.controller.js";
const router = Router();
// Buyurtma yaratish
router.post("/", createOrder);
// Barcha buyurtmalarni olish
router.get("/", getOrders);
export default router;
//# sourceMappingURL=order.routes.js.map