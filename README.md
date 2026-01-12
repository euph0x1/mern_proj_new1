# Faculty Workload & Timetable Management System

A full-stack application for managing faculty workloads and timetables with React frontend and Express + MongoDB backend.

## Features

- Add and delete faculty members
- Add and delete timetable entries
- View faculty workload summary
- View timetable overview
- Data persisted in local MongoDB database

## Prerequisites

Before running this application, make sure you have:

1. **Node.js** installed (v14 or higher)
2. **MongoDB** installed and running locally on your machine

### Installing MongoDB Locally

**Windows:**
1. Download MongoDB Community Server from [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Run the installer and follow the installation wizard
3. MongoDB should be installed in `C:\Program Files\MongoDB\Server\<version>\bin`
4. Start MongoDB service (usually runs automatically as a Windows service)

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt-get install mongodb

# Start MongoDB
sudo systemctl start mongodb
```

Verify MongoDB is running:
- MongoDB should be accessible at `mongodb://localhost:27017`
- Default database path: `C:\data\db` (Windows) or `/data/db` (Linux/Mac)

## Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Option 1: Run Both Servers Together (Recommended)

Run both the backend and frontend servers simultaneously:
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend React app on `http://localhost:3000`

### Option 2: Run Servers Separately

**Terminal 1 - Backend Server:**
```bash
npm run server
```

**Terminal 2 - Frontend Server:**
```bash
npm start
```

## Usage

1. Make sure MongoDB is running locally
2. Start the application using `npm run dev` or run servers separately
3. Open your browser and navigate to `http://localhost:3000`
4. Use the navigation to:
   - **Faculty**: Add faculty members with their department and workload
   - **Timetable**: Add timetable entries for faculty members
   - Delete items using the "Delete" buttons

## API Endpoints

### Faculty
- `GET /api/faculty` - Get all faculty
- `POST /api/faculty` - Create new faculty
- `DELETE /api/faculty/:id` - Delete faculty by ID

### Timetable
- `GET /api/timetable` - Get all timetable entries
- `POST /api/timetable` - Create new timetable entry
- `DELETE /api/timetable/:id` - Delete timetable entry by ID

## Project Structure

```
mern_proj_new1/
├── server/
│   ├── index.js          # Express server setup
│   ├── models/           # MongoDB models
│   │   ├── Faculty.js
│   │   └── Timetable.js
│   └── routes/           # API routes
│       ├── facultyRoutes.js
│       └── timetableRoutes.js
├── src/
│   ├── components/       # React components
│   ├── pages/            # Page components
│   ├── utils/            # Utility functions
│   │   └── api.js        # API utility functions
│   └── App.js            # Main App component
└── package.json
```

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is installed and running
- Check if MongoDB service is running: `mongod --version`
- Verify MongoDB is listening on port 27017
- The app will create a database named `faculty_workload` automatically

### Backend Server Not Starting
- Check if port 5000 is available
- Make sure all dependencies are installed: `npm install`
- Check console for error messages

### Frontend Can't Connect to Backend
- Ensure backend server is running on port 5000
- Check browser console for CORS errors
- Verify API endpoint URLs in `src/utils/api.js`

## Available Scripts

- `npm start` - Runs the React frontend
- `npm run server` - Runs the Express backend
- `npm run dev` - Runs both frontend and backend concurrently
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production

## Technologies Used

- **Frontend**: React, React Router
- **Backend**: Express.js, Node.js
- **Database**: MongoDB (local)
- **HTTP Client**: Fetch API
