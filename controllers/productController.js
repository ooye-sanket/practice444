import { db } from "../config/db.js";

export const addProduct = (req, res) => {
  const { name, description, price, quantity } = req.body;

  if (!name || !price || !quantity)
    return res.status(400).json({ message: "Missing required fields" });

  const sql = "INSERT INTO products (name, description, price, quantity) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, description, price, quantity], (err) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.json({ message: "Product added successfully!" });
  });
};


export const getProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching products" });
    res.json(results);
  });
};
