# 🌌 Star Wars API Clone

A RESTful API built using **Node.js, Express.js, MongoDB, and JWT Authentication**. This project is inspired by the Star Wars API (SWAPI) and provides CRUD operations for Star Wars resources.

---

## 🚀 Features

- JWT Authentication (Register & Login)
- CRUD Operations
- Search by Name
- Filtering
- Pagination
- Input Validation
- Protected Routes
- MongoDB Atlas Integration
- Proper HTTP Status Codes
- MVC Architecture

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs
- express-validator
- dotenv
- cors
- nodemon

---

## 📂 Project Structure

```
starwars-api/
│
├── config/
│   └── db.js
│
├── controllers/
│
├── middleware/
│
├── models/
│
├── routes/
│
├── utils/
│
├── .env
├── package.json
├── server.js
└── README.md
```

---

## ⚙ Installation

Clone the repository

```bash
git clone https://github.com/reddyhemanth12/starwars-api.git
```

Move into the project

```bash
cd starwars-api
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_ATLAS_URI
JWT_SECRET=YOUR_SECRET_KEY
```

Start the server

```bash
npm run dev
```

---

## 🔐 Authentication APIs

### Register

```
POST /api/auth/register
```

### Login

```
POST /api/auth/login
```

---

## 👤 People APIs

```
POST   /api/people
GET    /api/people
GET    /api/people/:id
PUT    /api/people/:id
DELETE /api/people/:id
```

Search

```
GET /api/people?search=Luke
```

Filter

```
GET /api/people?gender=Male
```

Pagination

```
GET /api/people?page=1&limit=5
```

---

## 🪐 Planets APIs

```
POST   /api/planets
GET    /api/planets
GET    /api/planets/:id
PUT    /api/planets/:id
DELETE /api/planets/:id
```

---

## 🎬 Films APIs

```
POST   /api/films
GET    /api/films
GET    /api/films/:id
PUT    /api/films/:id
DELETE /api/films/:id
```

---

## 🚀 Starships APIs

```
POST   /api/starships
GET    /api/starships
GET    /api/starships/:id
PUT    /api/starships/:id
DELETE /api/starships/:id
```

---

## 🚗 Vehicles APIs

```
POST   /api/vehicles
GET    /api/vehicles
GET    /api/vehicles/:id
PUT    /api/vehicles/:id
DELETE /api/vehicles/:id
```

---

## 👽 Species APIs

```
POST   /api/species
GET    /api/species
GET    /api/species/:id
PUT    /api/species/:id
DELETE /api/species/:id
```

---

## ✅ HTTP Status Codes

- 200 OK
- 201 Created
- 400 Bad Request
- 401 Unauthorized
- 404 Not Found
- 500 Internal Server Error

---

## 📮 Testing

All APIs were tested using **Postman**.

---

## 👨‍💻 Author

**Hemanth Reddy**
