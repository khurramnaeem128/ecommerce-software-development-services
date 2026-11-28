
require('dotenv').config()

const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')

const pool = require('./db')
const enquiriesRouter = require('./routes/enquiries')

const app = express()
const PORT = process.env.PORT || 5000

// Security middleware
app.use(helmet())

// Frontend connection
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  })
)

// Parse JSON requests
app.use(express.json({ limit: '20kb' }))

// API rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
})

app.use('/api', apiLimiter)

// Welcome route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to CommerceCraft API',
    status: 'running',
  })
})

// Database health check
app.get('/api/health', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() AS database_time')

    res.status(200).json({
      status: 'success',
      message: 'CommerceCraft backend is running.',
      database: 'connected',
      databaseTime: result.rows[0].database_time,
    })
  } catch (error) {
    console.error('Database connection error:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Database connection failed.',
    })
  }
})

// Project enquiry API
app.use('/api/enquiries', enquiriesRouter)

// Handle unknown API routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found.',
  })
})

// Local development server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`CommerceCraft backend running on port ${PORT}`)
  })
}

// Export Express app for Vercel
module.exports = app
