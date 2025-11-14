const express = require('express');
require('dotenv').config();
const recoRoutes = require('./routes/recoRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/recommendations', recoRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
