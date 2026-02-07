import { Router } from "express";
import auth from "../middleware/auth.middleware.js";
import { addToCart, getCart } from "../controllers/cart.controller.js";
const router = Router();
router.post("/", auth, addToCart);
router.get("/", auth, getCart);
export default router;
//# sourceMappingURL=cart.routes.js.map