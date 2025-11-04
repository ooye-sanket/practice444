import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

export const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "auth_db"
});

db.connect(err => {
  if (err) {
    console.error(" DB Connection Error:", err);
  } else {
    console.log("MySQL Connected...");
  }w
});