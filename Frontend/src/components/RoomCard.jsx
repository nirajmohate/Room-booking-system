import { useState } from "react";
import axios from "axios";

export default function RoomCard({ room }) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");
  const bookRoom = async () => {
    try {
      await axios.post("http://localhost:5000/api/bookings", {
        roomId: room._id,
        startDate,
        endDate,
      },
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

      setMessage("Booking Successful!");
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      setMessage("Room not available");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">

      <img
        src={room.image}
        alt={room.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">

        <h3 className="text-xl font-bold">{room.name}</h3>

        <p className="text-gray-600 mb-2">
          ₹{room.price_per_night} / night
        </p>

        <div className="flex gap-2 mb-2">
          <input
            type="date"
            className="border p-2 rounded w-full"
            onChange={(e) => setStartDate(e.target.value)}
          />

          <input
            type="date"
            className="border p-2 rounded w-full"
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <button
          onClick={bookRoom}
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Book Room
        </button>

        {message && (
          <p className="text-sm mt-2 text-center text-green-600">
            {message}
          </p>
        )}

      </div>
    </div>
  );
}