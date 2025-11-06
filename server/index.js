const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const facultyRoutes = require('./routes/facultyRoutes');
const timetableRoutes = require('./routes/timetableRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB local connection
const MONGODB_URI = 'mongodb://localhost:27017/faculty_workload';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('Connected to MongoDB successfully');
})
.catch((error) => {
  console.error('MongoDB connection error:', error);
  console.log('Make sure MongoDB is running on your local machine');
});

// Routes
app.use('/api/faculty', facultyRoutes);
app.use('/api/timetable', timetableRoutes);

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Faculty Workload API is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

