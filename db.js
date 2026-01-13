const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",      // your MySQL host
  user: "root",           // your MySQL username
  password: "password",   // your MySQL password
  database: "serveysdb"   // your database name
});

db.connect(err => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("MySQL connected");
  }
});

module.exports = db;
