import { useEffect, useState } from "react";
import axios from "axios";

export default function MyBookings() {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {

    const fetchBookings = async () => {
      try {

        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/bookings/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setBookings(res.data);

      } catch (err) {
        console.log(err);
      }
    };

    fetchBookings();

  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-6 text-center">
        My Bookings
      </h1>

      {bookings.length === 0 ? (
        <p className="text-center text-gray-500">
          No bookings yet
        </p>
      ) : (

        <div className="grid md:grid-cols-2 gap-6">

          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="bg-white rounded-xl shadow-lg p-5"
            >

              <img
                src={booking.room?.image}
                alt="room"
                className="h-40 w-full object-cover rounded mb-3"
              />

              <h3 className="text-xl font-bold">
                {booking.room?.name}
              </h3>

              <p className="text-gray-600">
                Start: {new Date(booking.startDate).toLocaleDateString()}
              </p>

              <p className="text-gray-600">
                End: {new Date(booking.endDate).toLocaleDateString()}
              </p>

            </div>
          ))}

        </div>

      )}

    </div>
  );
}