const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./src/db');
const searchRoutes = require('./src/routes/searchRoutes');

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use('/api', searchRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`SmartQuickBuy backend listening on port ${PORT}`);
});
