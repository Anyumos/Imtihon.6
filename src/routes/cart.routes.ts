import { Router } from "express";
import {
  addToCart,
  getCartItems,
  getCartItem,
  updateCartItem,
  deleteCartItem,
} from "../controllers/cart.controller.js";

const router = Router();

// Cart routes
router.post("/add_cart", addToCart);          
router.get("/get_carts", getCartItems);        
router.get("/get_cart/:id", getCartItem);      
router.put("/update_cart/:id", updateCartItem);    
router.delete("/delete_cart/:id", deleteCartItem); 

export default router;

