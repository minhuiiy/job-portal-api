const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const errorHandler = require('./middlewares/error');

// Load biến môi trường
dotenv.config();

// Kết nối cơ sở dữ liệu
connectDB();

// Route files
const auth = require('./routes/auth');

const app = express();

// Request body parser
app.use(express.json());

// Enable CORS
app.use(cors());

// Logging khi dang o moi truong dev
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Mount routers
app.use('/api/auth', auth);

// Routes cơ bản kiểm tra server
app.get('/', (req, res) => {
    res.send('Job Portal API is running...');
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`));
