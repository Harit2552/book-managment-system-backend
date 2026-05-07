# Book Management System Backend

A RESTful backend API for managing books, authors, and library operations using Node.js, Express.js, and MongoDB.

## Features

- Add new books
- Get all books
- Search books by:
  - Author
  - Title
  - Genre
- Update book details
- Delete books
- MongoDB database integration
- REST API architecture
- Express Router structure
- Environment variable support using dotenv

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Nodemon

---

## Project Structure

```bash
book-managment-system-backend/
│
├── Models/
│   └── Book.js
│
├── Routes/
│   └── bookRoutes.js
│
├── db/
│   └── db.js
│
├── server.js
├── package.json
├── .env
└── README.md