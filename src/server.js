require('dotenv').config();
const express = require('express');
const cors = require('cors');

const employeesRoutes = require('./routes/employees');
const surveyRoutes = require('./routes/survey');
const adminRoutes = require('./routes/admin');

const app = express();

app.use(cors()); // untuk mula, benarkan semua origin (boleh ketatkan lepas frontend siap)
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ ok: true, service: 'hr-canteen-backend' });
});

app.use('/api/employees', employeesRoutes);
app.use('/api/survey', surveyRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`HR Canteen backend running on port ${PORT}`);
});
