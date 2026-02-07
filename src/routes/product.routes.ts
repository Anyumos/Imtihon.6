import { Router } from "express";
import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

const router = Router();

// Product routes
router.post("/create_product", createProduct);        
router.get("/get_products", getProducts);           
router.get("/get_one_product/:id", getProduct);         
router.put("/update_product/:id", updateProduct);     
router.delete("/delete_product/:id", deleteProduct);   

export default router;

