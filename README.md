# MERN Auth Test Project

This is a full-stack MERN (MongoDB, Express, React, Node.js) authentication project featuring a Vite-based React frontend and an Express backend. 

## Project Structure
- `/client` - Vite React Frontend
- `/server` - Express Node.js Backend

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB URI (if using a custom database)

### Installation

1. Clone the repository and install dependencies for both the client and the server:
   ```bash
   cd client
   npm install

   cd ../server
   npm install
   ```

## Environment Variables (.env)

You need to create a `.env` file in both the `client` and `server` folders with the following exact configurations.

### Client Environment Variables (`client/.env`)

Create a `.env` file inside the `client` directory:

```env
# The URL of your Node.js backend server
VITE_BACKEND_URL='http://localhost:3000'
```

### Server Environment Variables (`server/.env`)

Create a `.env` file inside the `server` directory:

```env
PORT='3000'
CORS_ORIGIN='http://localhost:5173'
MONGO_URI='<YOUR_MONGODB_URI>'
JWT_SECRET='<YOUR_JWT_SECRET>'
NODE_ENV='development'

# Email service credentials
SMTP_USER='<YOUR_SMTP_USER>'
SMTP_PASS='<YOUR_SMTP_PASSWORD>'
SENDER_EMAIL='<YOUR_SENDER_EMAIL>'

# The URL of your Vite frontend for CORS and email links
CLIENT_URL='http://localhost:5173'
```

## Running the App

Run both the client and the server simultaneously or in separate terminal tabs.

**Starting the the server (Backend):**
```bash
cd server
npm start
```
*(Runs on http://localhost:3000)*

**Starting the client (Frontend):**
```bash
cd client
npm run dev
```
*(Runs on http://localhost:5173)*
