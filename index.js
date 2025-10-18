// index.js
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const userRoutes = require('./routes/users'); // CommonJS route
const ErrorHandle = require('./middleware/ErrorHandle'); // CommonJS error handler

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);

// Homepage Route - Sleek Modern Frontend
app.get('/', (req, res) => {
  res.send(`
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login & Signup API</title>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap');

      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        font-family: 'Roboto', sans-serif;
        background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
        color: #fff;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
      }

      h1 {
        font-size: 3rem;
        margin-bottom: 1rem;
        color: #ff6b6b;
        animation: slideDown 1s ease-out;
      }

      p {
        font-size: 1.2rem;
        margin-bottom: 2rem;
        color: #f1f1f1;
      }

      .routes {
        display: flex;
        flex-direction: column;
        gap: 15px;
        max-width: 400px;
        width: 90%;
      }

      .route-card {
        background: rgba(255, 255, 255, 0.05);
        padding: 15px 25px;
        border-radius: 12px;
        font-size: 1.1rem;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
      }

      .route-card:hover {
        background: rgba(255, 255, 255, 0.15);
        transform: translateY(-5px) scale(1.02);
        box-shadow: 0 6px 20px rgba(0,0,0,0.3);
      }

      hr {
        width: 60%;
        border: 1px solid rgba(255,255,255,0.2);
        margin: 20px auto;
      }

      footer {
        margin-top: 50px;
        font-size: 0.9rem;
        color: rgba(255,255,255,0.6);
      }

      @keyframes slideDown {
        0% { opacity: 0; transform: translateY(-50px); }
        100% { opacity: 1; transform: translateY(0); }
      }
    </style>
  </head>
  <body>
    <h1>🚀 Login & Signup API</h1>
    <p>Welcome! Your API is up and running. Explore the available routes below:</p>
    <hr>
    <div class="routes">
      <div class="route-card">POST /api/users/register</div>
      <div class="route-card">POST /api/users/login</div>
      <div class="route-card">GET /api/users/profile</div>
    </div>
    <footer>&copy; 2025 Login & Signup API</footer>
  </body>
  </html>
  `);
});


// Error handler
app.use(ErrorHandle); // must be a function (see below)

// Database Connection
const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/loginsignupjwt', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('📂 MongoDB Connected: localhost');
  } catch (error) {
    console.error('❌ MongoDB Connection Failed:', error.message);
    process.exit(1);
  }
};

const PORT = process.env.PORT || 5000;
const URL = `http://localhost:${PORT}`;

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on ${URL}`);

});

// Connect to MongoDB
connectDB();
