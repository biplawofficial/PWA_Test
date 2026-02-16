# Price Tracker Application

This is a full-stack application with an Express backend and a React (Vite) frontend.

## Prerequisites

- [Node.js](https://nodejs.org/) installed.
- [MongoDB](https://www.mongodb.com/) installed and running locally, or a MongoDB Atlas connection string.

## Setup

### 1. Backend

1.  Navigate to the `Backend` directory:
    ```bash
    cd Backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `Backend` directory with your MongoDB connection string:
    ```env
    MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/price-tracker
    ```
4.  Start the server:
    ```bash
    npm start
    ```
    The backend will run on `http://localhost:8000`.

### 2. Frontend

1.  Open a new terminal and navigate to the `Frontend/price-tracker-frontend` directory:
    ```bash
    cd Frontend/price-tracker-frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    The frontend will run on `http://localhost:5173`.

## Running on Windows vs. Linux

The commands above work for both **Windows** (PowerShell, Command Prompt, Git Bash) and **Linux** (Bash, Zsh).

### Windows Specifics

- Ensure `node` and `npm` are in your PATH.
- If using PowerShell, you may need to set the execution policy if you encounter script errors (though standard `npm` commands usually work fine).

### Linux Specifics

- You might need `sudo` for global installations (not required for this project).
- Ensure your MongoDB service is running (`sudo systemctl start mongod`).

## Build for Production

1.  Navigate to the frontend directory.
2.  Run `npm run build`.
3.  Run `npm run preview` to test the production build locally.
