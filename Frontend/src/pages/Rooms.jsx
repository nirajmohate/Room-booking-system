import { useEffect, useState } from "react";
import axios from "axios";
import RoomCard from "../components/RoomCard";

export default function Rooms() {

  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/rooms")
      .then((res) => setRooms(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-6 text-center">
        Rooms
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {rooms.length > 0 ? (
          rooms.map((room) => (
            <RoomCard key={room._id} room={room} />
          ))
        ) : (
          <p className="text-center col-span-3">No rooms available</p>
        )}

      </div>

    </div>
  );
}