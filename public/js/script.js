const rooms = [
  {
    room_name: "Deluxe Comfort Room",
    room_type: "Deluxe",
    price: 2499,
    capacity: 2,
    image_url: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
    description: "Beautiful room for couples and business guests.",
    facilities: "WiFi, AC, TV, Breakfast"
  },
  {
    room_name: "Premium View Room",
    room_type: "Premium",
    price: 3499,
    capacity: 3,
    image_url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    description: "Premium room with elegant interior and city view.",
    facilities: "WiFi, AC, TV, Balcony, Mini Bar"
  },
  {
    room_name: "Family Suite",
    room_type: "Family Suite",
    price: 4999,
    capacity: 5,
    image_url: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
    description: "Spacious suite for family stay.",
    facilities: "WiFi, AC, TV, Sofa, Dining Area"
  },
  {
    room_name: "Executive Suite",
    room_type: "Executive Suite",
    price: 6999,
    capacity: 4,
    image_url: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
    description: "Luxury executive suite with premium facilities.",
    facilities: "WiFi, AC, TV, Jacuzzi, Lounge Access"
  },
  {
    room_name: "Royal Luxury Room",
    room_type: "Luxury",
    price: 8499,
    capacity: 2,
    image_url: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
    description: "Royal room with luxury interiors.",
    facilities: "WiFi, AC, Smart TV, Bathtub"
  },
  {
    room_name: "Garden View Room",
    room_type: "Deluxe",
    price: 2899,
    capacity: 2,
    image_url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
    description: "Peaceful room with fresh garden view.",
    facilities: "WiFi, AC, Garden View, Breakfast"
  },
  {
    room_name: "Business Premium Room",
    room_type: "Premium",
    price: 3999,
    capacity: 2,
    image_url: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80",
    description: "Perfect room for business travelers.",
    facilities: "WiFi, Work Desk, AC, Coffee Maker"
  },
  {
    room_name: "Twin Sharing Room",
    room_type: "Deluxe",
    price: 3199,
    capacity: 2,
    image_url: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1200&q=80",
    description: "Ideal room for friends and colleagues.",
    facilities: "WiFi, AC, Twin Beds, TV"
  },
  {
    room_name: "Honeymoon Suite",
    room_type: "Luxury",
    price: 9499,
    capacity: 2,
    image_url: "https://images.unsplash.com/photo-1609949279531-cf48d64bed89?auto=format&fit=crop&w=1200&q=80",
    description: "Romantic suite for couples.",
    facilities: "WiFi, AC, Decoration, Bathtub"
  },
  {
    room_name: "Presidential Suite",
    room_type: "Executive Suite",
    price: 12999,
    capacity: 6,
    image_url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
    description: "Top-class suite for VIP guests.",
    facilities: "WiFi, Private Lounge, Jacuzzi, Dining"
  }
];

function showRooms() {
  const roomsList = document.getElementById("roomsList");

  if (!roomsList) return;

  roomsList.innerHTML = rooms.map(room => `
    <div class="room-card">
      <img src="${room.image_url}" alt="${room.room_name}" style="width:100%;height:220px;object-fit:cover;">
      <div class="room-card-content">
        <h3>${room.room_name}</h3>
        <p>${room.description}</p>
        <p class="price">₹${room.price.toLocaleString("en-IN")} / night</p>
        <p><b>Capacity:</b> ${room.capacity} guests</p>
        <p><b>Facilities:</b> ${room.facilities}</p>
        <br>
        <a class="btn" href="/booking.html?room=${encodeURIComponent(room.room_name)}">Book Now</a>
      </div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", showRooms);