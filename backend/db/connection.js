// connection.js - MySQL connection placeholder
import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "onlineshoppingplatform"
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ Connected to MySQL");
});

export default db;
