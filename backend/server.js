const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const incidentRoutes = require('./routes/incidentRoutes');

// Load environment variables from .env into process.env
dotenv.config();

// Make sure the MongoDB connection string is provided
if (!process.env.MONGO_URI) {
  console.error('❗️ MONGO_URI is not defined in .env. Please add it.');
  process.exit(1);
}

const app = express();

// Middleware to parse JSON bodies and enable CORS
app.use(express.json());
app.use(cors());
app.use('/api/incidents', incidentRoutes);

// Connect to MongoDB and start the server only after successful connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully');
    app.listen(process.env.PORT || 3000, () => {
      console.log('🚀 Server running on http://localhost:' + (process.env.PORT || 3000));
    });
  })
  .catch(err => {
    console.error('❌ Could not connect to MongoDB:', err);
    process.exit(1);
  });
