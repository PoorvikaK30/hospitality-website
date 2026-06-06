const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 5000;

const bookingsFile = path.join(__dirname, "bookings.json");

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function readBookings() {
  if (!fs.existsSync(bookingsFile)) {
    fs.writeFileSync(bookingsFile, JSON.stringify([]));
  }
  return JSON.parse(fs.readFileSync(bookingsFile, "utf8"));
}

function saveBookings(bookings) {
  fs.writeFileSync(bookingsFile, JSON.stringify(bookings, null, 2));
}

app.post("/api/bookings", (req, res) => {
  const b = req.body;

  const bookings = readBookings();

  const newBooking = {
    id: Date.now(),
    full_name: b.full_name,
    email: b.email,
    phone: b.phone,
    room_name: b.room_name,
    price: b.price,
    guests: b.guests,
    check_in: b.check_in,
    check_out: b.check_out,
    payment_method: b.payment_method,
    total_amount: b.total_amount,
    payment_status: b.payment_status || "Pending",
    razorpay_payment_id: b.razorpay_payment_id || "Not Paid",
    created_at: new Date().toISOString()
  };

  bookings.unshift(newBooking);
  saveBookings(bookings);

  res.json({
    message: "Booking saved successfully",
    bookingId: newBooking.id
  });
});

app.get("/api/bookings", (req, res) => {
  const bookings = readBookings();
  res.json(bookings);
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Website running on port ${PORT}`);
});