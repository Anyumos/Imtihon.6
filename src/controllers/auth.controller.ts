import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import pool from "../config/db.js";
import { generateToken } from "../utils/jwt.js";

export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  await pool.query(
    "INSERT INTO users(email, password) VALUES($1,$2)",
    [email, hash]
  );

  res.json({ message: "User registered" });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await pool.query(
    "SELECT * FROM users WHERE email=$1",
    [email]
  );

  if (!user.rows.length)
    return res.status(401).json({ error: "User not found" });

  const ok = await bcrypt.compare(password, user.rows[0].password);
  if (!ok)
    return res.status(401).json({ error: "Wrong password" });

  const token = generateToken(user.rows[0].id);
  res.json({ token });
};
