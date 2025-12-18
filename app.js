const express = require('express');
const logger = require('./middleware/loggerMiddleware');
const authRoutes = require('./routes/authRoutes');
const activityRoutes = require('./routes/activityRoutes');

const app = express();
app.use(express.json());
app.use(logger);

app.use(authRoutes);
app.use(activityRoutes);

app.listen(3000, () => {
  console.log('Server berjalan di http://localhost:3000');
});
