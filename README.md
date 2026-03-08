Room Booking System

This is a simple full-stack room booking application built with the MERN stack.
Users can register, log in, view available rooms, and book rooms for selected dates. The application also shows the user’s bookings.

The project is divided into two parts: a backend API built with Node.js and Express, and a frontend interface built with React.

Project Structure
room-booking-system
│
├── backend
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   ├── server.js
│   └── package.json
│
└── frontend
    ├── src
    │   ├── components
    │   ├── pages
    │   ├── context
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
Features

User authentication (register and login)

View available rooms

Book rooms with start date and end date

View personal bookings

Protected routes for authenticated users

Dashboard showing featured rooms

Separate page showing all rooms

Technologies Used

Frontend
React
React Router
Axios
Tailwind CSS

Backend
Node.js
Express.js
MongoDB
Mongoose
JWT Authentication

Prerequisites

Before running the project make sure the following are installed:

Node.js
MongoDB (local installation or MongoDB Atlas)
Git

Backend Setup

Navigate to the backend folder.

cd backend

Install dependencies.

npm install

Create a .env file in the backend folder.

Example .env configuration:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/room-booking
JWT_SECRET=supersecretjwtkey123

Start the backend server.

npm run dev

or

node server.js

The API will run on:

http://localhost:5000
Frontend Setup

Navigate to the frontend folder.

cd frontend

Install dependencies.

npm install

Start the development server.

npm run dev

The frontend will run on:

http://localhost:5173
API Endpoints

Authentication

POST /api/auth/register
POST /api/auth/login

Rooms

GET /api/rooms

Bookings

POST /api/bookings
GET /api/bookings/my
Database

The application uses MongoDB.

Example room document:

{
  "name": "Deluxe Room",
  "pricePerNight": 2000,
  "image": "https://example.com/image.jpg"
}
How the Application Works

Users register and log in to receive a JWT token.

The token is stored in local storage on the frontend.

Protected routes require the token for access.

Users can view rooms and create bookings.

Bookings are stored in MongoDB and linked to the user and room.

Running the Full Application

Start MongoDB.

Start the backend server.

cd backend
npm run dev

Start the frontend.

cd frontend
npm run dev

Open the application in the browser.

http://localhost:5173
