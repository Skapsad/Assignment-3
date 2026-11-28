const mongoose = require('mongoose');

// Save to specific collection
mongoose.connect(process.env.MONGODB_URI, {
  dbName: 'assignment-tracker'
})

// Read the Atlas connection string from the environment.
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected')) // If Successful Connection
  .catch((error) => console.error('MongoDB connection failed:', error.message)); // If connection fails

