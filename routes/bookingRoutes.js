const express = require("express");
const db = require("../config/db");

const router = express.Router();

router.post("/", (req, res) => {
  const {
    full_name,
    email,
    phone,
    room_type,
    check_in,
    check_out,
    guests,
    special_request
  } = req.body;

  const sql = `
    INSERT INTO bookings 
    (full_name, email, phone, room_type, check_in, check_out, guests, special_request)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [full_name, email, phone, room_type, check_in, check_out, guests, special_request],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Booking failed" });
      }

      res.json({
        message: "Booking successful",
        bookingId: result.insertId
      });
    }
  );
});

router.get("/", (req, res) => {
  db.query("SELECT * FROM bookings", (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching bookings" });
    }
    res.json(results);
  });
});

module.exports = router;