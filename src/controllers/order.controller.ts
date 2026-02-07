import type { Request, Response } from "express";
import pool from "../config/db.js";

// Buyurtma yaratish
export const createOrder = async (req: Request, res: Response) => {
  try {
    const { userId, products } = req.body; // userId va product array

    if (!userId || !products || !Array.isArray(products)) {
      return res.status(400).json({ error: "Invalid data" });
    }

    // Order yaratish
    const orderResult = await pool.query(
      "INSERT INTO orders(user_id) VALUES($1) RETURNING id",
      [userId]
    );

    const orderId = orderResult.rows[0].id;

    // Order items qo'shish
    for (const product of products) {
      const { productId, quantity } = product;
      await pool.query(
        "INSERT INTO order_items(order_id, product_id, quantity) VALUES($1, $2, $3)",
        [orderId, productId, quantity]
      );
    }

    res.status(201).json({ message: "Order created", orderId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// Barcha buyurtmalarni olish
export const getOrders = async (req: Request, res: Response) => {
  try {
    const ordersResult = await pool.query(
      `SELECT o.id as order_id, o.user_id, oi.product_id, oi.quantity
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id`
    );

    res.json(ordersResult.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
