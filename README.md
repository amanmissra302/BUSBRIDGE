# 🚌 BusBridge - Scalable Bus Reservation Backend

A scalable Bus Reservation System built using **Node.js, Express.js, MongoDB, and Redis**. The project focuses on handling **concurrent seat booking** safely using **Redis Distributed Locking** and **MongoDB Transactions**.

---

## 🚀 Features

- JWT Authentication
- Role Based Authorization (Admin/User)
- Bus Management (Admin)
- Route Management (Admin)
- Schedule Management (Admin)
- Seat Booking
- Booking Cancellation
- View My Bookings
- MongoDB Transactions
- Redis Distributed Locking
- Concurrent Booking Handling
- RESTful APIs

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Redis Cloud
- JWT
- bcrypt
- dotenv

---

## 📁 Folder Structure

```
src
│
├── config
│   ├── db.js
│   └── redis.js
│
├── controllers
├── middlewares
├── models
├── routes
├── utils
│
server.js
```

---

# Authentication APIs

| Method | Endpoint |
|---------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |
| GET | /api/auth/profile |

---

# Bus APIs

| Method | Endpoint |
|---------|----------|
| POST | /api/bus |
| GET | /api/bus |
| PATCH | /api/bus/:id |
| DELETE | /api/bus/:id |

---

# Route APIs

| Method | Endpoint |
|---------|----------|
| POST | /api/route |
| GET | /api/route |
| PATCH | /api/route/:id |
| DELETE | /api/route/:id |

---

# Schedule APIs

| Method | Endpoint |
|---------|----------|
| POST | /api/schedule |
| GET | /api/schedule |

---

# Booking APIs

| Method | Endpoint |
|---------|----------|
| POST | /api/booking |
| GET | /api/booking/mybookings |
| POST | /api/booking/cancel/:id |

---

# Booking Flow

```
User

↓

Authentication

↓

Redis Lock

↓

MongoDB Transaction

↓

Booking Created

↓

Redis Unlock
```

---

# Redis Locking

A distributed locking mechanism has been implemented to prevent multiple users from booking the same seat simultaneously.

```javascript
const lock = await client.set(lockKey, "LOCKED", {
    NX: true,
    EX: 300
});
```

- NX ensures that only one request acquires the lock.
- EX automatically expires the lock after 300 seconds.
- Lock is released using `DEL` after transaction completion.

---

# MongoDB Transactions

Seat booking is wrapped inside a MongoDB transaction to ensure atomicity.

```
Start Transaction

↓

Update Seat Status

↓

Create Booking

↓

Commit Transaction

↓

Rollback on Failure
```

---

# Concurrency Testing

A custom Node.js script using **Axios** and **Promise.all()** was created to simulate multiple concurrent booking requests.
<img width="464" height="143" alt="Screenshot 2026-07-09 142832" src="https://github.com/user-attachments/assets/6ce56bc8-25a5-4c8d-9c96-3f4b86d6a324" />

Result:

- Only one request successfully booked the seat.
- Other concurrent requests were rejected by Redis Lock.
- Remaining requests received "Seat Already Booked" after transaction completion.

---

# Installation

```bash
git clone https://github.com/<your-username>/BusBridge.git

cd BusBridge

npm install
```

Create a `.env` file.

```
PORT=5000

MONGO_URI=YOUR_MONGO_URI

JWT_SECRET=YOUR_SECRET

REDIS_URL=YOUR_REDIS_URL
```

Run

```bash
npm run dev
```

---

# Future Improvements

- Payment Gateway
- Email Notifications
- Seat Selection UI
- Live Seat Availability
- Docker Deployment
- CI/CD Pipeline

---

# Author

**Aman Kumar Mishra**

B.Tech Information Technology

Backend Developer
