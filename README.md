# Library Management System - Backend API

A robust Backend API for managing a university library system, built with Node.js, Express, and MongoDB.

## Features
- Add, View, Update, and Delete Books
- Search books by title
- Mongoose schema with strict validations
- Error handling middleware
- Proper HTTP status codes
- Environment variable configuration

## Tech Stack
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose
- **Environment**: dotenv

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/books` | Add a new book |
| GET | `/books` | Get all book records |
| GET | `/books/:id` | Get book by ID |
| PUT | `/books/:id` | Update book details |
| DELETE | `/books/:id` | Delete book record |
| GET | `/books/search?title=xyz` | Search book by title |

## Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   NODE_ENV=development
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

## Deployment
- **GitHub**: Push the code to a new repository.
- **Render**: Connect the GitHub repository to Render, set the `Build Command` to `npm install`, and `Start Command` to `npm start`. Add environment variables in the Render dashboard.
