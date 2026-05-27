# NGO Contact Form System

A full stack NGO Contact and Registration Form System built using React, Node.js, Express.js, and PostgreSQL.

This project allows users to submit contact or registration details through a responsive frontend interface. Submitted data is stored securely in a PostgreSQL database using a REST API backend.

---

## Features

- Responsive Contact Form UI
- Name, Email, and Message Submission
- Email Validation
- PostgreSQL Database Integration
- REST API Backend
- Real-time Form Submission
- Backend Error Handling
- Clean and Modern User Interface

---

## Tech Stack

### Frontend
- React
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js

### Database
- PostgreSQL
- pgAdmin

---

## Project Structure

```bash
ngo-form-project
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── services
│   │   ├── styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend
│   ├── server.js
│   ├── db.js
│   └── package.json
│
└── README.md
```

---

## Screenshots

### Main Form UI
![Form UI](./screenshots/home.png)

### PostgreSQL Database
![Database](./screenshots/database.png)

---

## Installation

### Clone Repository

```bash
git clone https://github.com/vinaykumarnayak910-prog/ngo-form-project.git
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:
```bash
http://localhost:5173
```

---

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on:
```bash
http://localhost:5000
```

---

## PostgreSQL Setup

Create a database named:

```sql
ngo_db
```

Create table:

```sql
CREATE TABLE contacts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Environment Variables

Create a `.env` file inside backend folder:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=ngo_db
DB_PASSWORD=your_password
DB_PORT=5433
```

---

## API Endpoints

### Get All Contacts

```http
GET /api/contacts
```

### Add Contact

```http
POST /api/contacts
```

---

## Future Improvements

- Admin Dashboard
- Authentication System
- Email Notifications
- Dark Mode
- Contact Search and Filters
- Deployment Support

---

## Author

Vinaya Kumar 