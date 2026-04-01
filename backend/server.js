const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// require('dotenv').config(); // Uncomment when .env is ready or connected to MongoDB

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
const astrologyRoutes = require('./routes/astrologyRoutes');
app.use('/api/astrology', astrologyRoutes);

app.get('/', (req, res) => {
  res.send('Astrology API is Running...');
});

// Database Connection
/*
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error(err));
*/

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
