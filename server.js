const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ success: true, message: 'Star Wars API Clone is running' });
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/people', require('./routes/peopleRoutes'));
app.use('/api/planets', require('./routes/planetRoutes'));
app.use('/api/films', require('./routes/filmRoutes'));
app.use('/api/starships', require('./routes/starshipRoutes'));
app.use('/api/vehicles', require('./routes/vehicleRoutes'));
app.use('/api/species', require('./routes/speciesRoutes'));

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Not Found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
