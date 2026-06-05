const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/bookings", (req, res) => {
  const b = req.body;

  const sql = `
    INSERT INTO bookings
    (full_name, email, phone, room_name, price, guests, check_in, check_out, payment_method, total_amount, payment_status, razorpay_payment_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [
    b.full_name,
    b.email,
    b.phone,
    b.room_name,
    b.price,
    b.guests,
    b.check_in,
    b.check_out,
    b.payment_method,
    b.total_amount,
    b.payment_status || "Pending",
    b.razorpay_payment_id || "Not Paid"
  ], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Booking failed", error: err.message });
    }

    res.json({ message: "Booking saved successfully", bookingId: result.insertId });
  });
});

app.get("/api/bookings", (req, res) => {
  db.query("SELECT * FROM bookings ORDER BY id DESC", (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Cannot fetch bookings" });
    }

    res.json(results);
  });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(5000, () => {
  console.log("Website running at http://localhost:5000");
});