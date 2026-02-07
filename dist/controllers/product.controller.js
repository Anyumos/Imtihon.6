import pool from "../config/db.js";
export const getAll = async (req, res) => {
    const products = await pool.query("SELECT * FROM products");
    res.json(products.rows);
};
export const getOne = async (req, res) => {
    const { id } = req.params;
    const product = await pool.query("SELECT * FROM products WHERE id=$1", [id]);
    res.json(product.rows[0]);
};
//# sourceMappingURL=product.controller.js.map