import type { Request, Response } from "express";
import pool from "../config/db.js";

// Create cart item
export const addToCart = async (req: Request, res: Response) => {
  try {
    const { userId, productId, quantity } = req.body;
    if (!userId || !productId || !quantity)
      return res.status(400).json({ error: "userId, productId and quantity required" });

    const result = await pool.query(
      "INSERT INTO cart(user_id, product_id, quantity) VALUES($1, $2, $3) RETURNING *",
      [userId, productId, quantity]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// Get all cart items
export const getCartItems = async (req: Request, res: Response) => {
  try {
    const { userId } = req.query; // optional: filter by user
    let query = "SELECT * FROM cart";
    let params: any[] = [];

    if (userId) {
      query += " WHERE user_id=$1";
      params.push(userId);
    }

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// Get cart item by ID
export const getCartItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM cart WHERE id=$1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Cart item not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// Update cart item
export const updateCartItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;
    const result = await pool.query(
      "UPDATE cart SET quantity=$1 WHERE id=$2 RETURNING *",
      [quantity, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// Delete cart item
export const deleteCartItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM cart WHERE id=$1", [id]);
    res.json({ message: "Cart item deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

