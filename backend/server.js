const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const authRoutes = require('./routes/auth.routes.js');
const mechanicRoutes = require('./routes/mechanic.routes.js');
const bookingRoutes = require('./routes/booking.routes.js');
const cors = require('cors');

dotenv.config();

const app = express();
app.use(cors(
  {
    origin: `${process.env.CORS}` || '*',
    credentials: true,
  }
));
app.use(express.json({limit: '5mb'}));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));


mongoose.connect(`${process.env.MONGODB_URI}`)
.then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.use('/api/auth', authRoutes);
app.use('/api/mechanic', mechanicRoutes);
app.use('/api/booking', bookingRoutes);

const userAuth = require('./routes/user.routes.js');
app.use('/api/user', userAuth);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
