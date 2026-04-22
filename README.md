# 🩸 HerCycle — Menstrual Cycle Tracker

A full-stack web application that helps individuals track and predict menstrual cycles, log symptoms, and access personalized health insights.

> **Course Project** — UBCA301L: Full Stack Application Development  
> **Institution** — Vellore Institute of Technology (VIT), November 2025  
> **Team** — Kamalika Shree.V (23BCA0110) · Gopika.N (23BCA0135) · Sriram.S (23BCA0283)  
> **Guide** — Dr. Kavitha B.R

---

## 📋 Overview

HerCycle is a privacy-first menstrual health app that predicts period start dates and fertile windows using rule-based logic and historical cycle data. Users can also log symptoms, access health tips, consult doctors, and connect with a community.

---

## ✨ Features

- **Cycle Tracking** — Log period dates, calculate fertile windows & ovulation days
- **6-Month Predictions** — View upcoming cycle history at a glance
- **Symptom Logging** — Record physical and emotional changes
- **Health Tips** — Diet, exercise, and wellness advice tailored to your phase
- **Doctor Booking** — Book consultations with specialists (online/offline)
- **Community Page** — Connect with others on menstrual health
- **Secure Auth** — Register/login with hashed passwords

---

## 🛠️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | HTML, CSS, Bootstrap, JavaScript  |
| Backend   | Node.js, Express.js               |
| Database  | MongoDB (via Mongoose)            |
| Auth      | bcryptjs, express-session         |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or above)
- [MongoDB](https://www.mongodb.com/) (local or Atlas)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/srin2718/project.git
cd project

# 2. Install dependencies
npm install

# 3. Configure environment
# Create a .env file in the root directory:
# MONGODB_URI=your_mongodb_connection_string
# SESSION_SECRET=your_secret_key
# PORT=3000

# 4. Start the server
node server.js
```

Then open your browser and visit: `http://localhost:3000`

---

## 📁 Project Structure

```
project/
├── public/               # Frontend HTML, CSS, images
│   ├── home.html
│   ├── finallogin.html
│   ├── track.html
│   ├── health.html
│   ├── community.html
│   └── booking.html
├── models/               # Mongoose schemas
│   ├── userModel.js
│   └── bookingModel.js
├── server.js             # Express server & API routes
├── package.json
└── .env                  # (not tracked — create locally)
```

---

## 🔒 Privacy & Security

- Passwords are hashed using **bcryptjs**
- Sessions are managed securely with **express-session**
- Users can delete their own data

---

## 📄 License

This project was developed for academic purposes at VIT. Feel free to fork and build upon it.
