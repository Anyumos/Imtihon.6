import pool from "../config/db.js";
export const addToCart = async (req, res) => {
    const { productId, quantity } = req.body;
    await pool.query("INSERT INTO cart(user_id, product_id, quantity) VALUES($1,$2,$3)", [req.userId, productId, quantity]);
    res.json({ message: "Added to cart" });
};
export const getCart = async (req, res) => {
    const cart = await pool.query("SELECT * FROM cart WHERE user_id=$1", [req.userId]);
    res.json(cart.rows);
};
//# sourceMappingURL=cart.controller.js.map