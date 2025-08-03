 🌿 Wellness Session Platform
A full-stack web application that allows users to create, save as draft, and publish wellness sessions.
It includes JWT authentication, protected routes, and a React-based frontend.

🚀 Features
✅ User Registration & Login (JWT Authentication)
✅ Create & Save Draft Sessions
✅ Publish Sessions
✅ View All Published Sessions (Public)
✅ View & Edit User's Own Sessions (Private)
✅ RESTful API with MongoDB (Mongoose)
✅ Secure Routes using JWT Middleware

🛠 Tech Stack
🔹 Frontend
React + Vite

Fetch API for HTTP Requests

🔹 Backend
Node.js + Express.js

MongoDB + Mongoose

JWT for Authentication

bcrypt for Password Hashing

📂 Project Structure
 
wellness-session-platform/
│── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Session.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── sessions.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── .env
│
│── frontend/
│   ├── components/
│   │   └── SessionsEditor.jsx
│   ├── pages/
│   ├── services/
│   │   └── api.js
│   └── App.jsx
⚙️ Installation Guide
🔹 1️⃣ Clone the Repository
bash
Copy
Edit
git clone https://github.com/your-username/wellness-session-platform.git
cd wellness-session-platform
🔹 2️⃣ Backend Setup
bash
Copy
Edit
cd backend
npm install
Create a .env file:

ini
Copy
Edit
MONGO_URI=mongodb://localhost:27017/wellness-platform
JWT_SECRET=your_secret_key
PORT=3000
Start the backend:

bash
Copy
Edit
npm run dev
🔹 3️⃣ Frontend Setup
bash
Copy
Edit
cd frontend
npm install
Create a .env file:

ini
Copy
Edit
VITE_API_URL=http://localhost:3000
Start the frontend:

bash
Copy
Edit
npm run dev
🔑 Authentication Flow
1️⃣ Register or Login → Get JWT Token
2️⃣ Store the token in localStorage
3️⃣ Pass Authorization: Bearer <token> in API requests
4️⃣ Access protected routes

📌 API Endpoints
🔹 Auth Routes
Method	Endpoint	Description
POST	/register	Register a new user
POST	/login	Login & get token

🔹 Session Routes
Method	Endpoint	Description	Auth Required
GET	/sessions	Get all published sessions	❌ No
GET	/my-sessions	Get all user sessions	✅ Yes
GET	/my-sessions/:id	Get single user session	✅ Yes
POST	/my-sessions/save-draft	Save or update draft session	✅ Yes
POST	/my-sessions/publish	Publish session	✅ Yes

📬 Postman Example
1️⃣ Register User
http
Copy
Edit
POST http://localhost:3000/register
Content-Type: application/json
json
Copy
Edit
{
  "email": "test@example.com",
  "password": "mypassword123"
}
2️⃣ Login User
http
Copy
Edit
POST http://localhost:3000/login
Content-Type: application/json
json
Copy
Edit
{
  "email": "test@example.com",
  "password": "mypassword123"
}
📌 Copy the token from the response.

3️⃣ Save Draft Session
http
Copy
Edit
POST http://localhost:3000/my-sessions/save-draft
Authorization: Bearer <token>
Content-Type: application/json
json
Copy
Edit
{
  "title": "Morning Yoga Routine",
  "tags": ["yoga", "wellness"],
  "json_file_url": "https://example.com/yoga.json"
}
4️⃣ Publish Session
http
Copy
Edit
POST http://localhost:3000/my-sessions/publish
Authorization: Bearer <token>
Content-Type: application/json
json
Copy
Edit
{
  "title": "Meditation Basics",
  "tags": ["meditation", "relaxation"],
  "json_file_url": "https://example.com/meditation.json"
}
