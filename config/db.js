const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root123",   // Put your MySQL password here
  database: "hospitality_booking"
});

db.connect((err) => {
  if (err) {
    console.log("MySQL Connection Failed");
    console.log(err.message);
    return;
  }

  console.log("MySQL Connected Successfully");
});

module.exports = db;