require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const { verifyConnection } = require('./config/emailConfig')
const contactRoutes = require('./routes/contact.routes')

const app = express()
const PORT = process.env.PORT || 3001

// Initialize email configuration (runs once on deployment)
verifyConnection().then(ready => {
    if (ready) {
        console.log('✅ Email service initialized successfully')
    } else {
        console.warn('⚠️  Email service not configured (may fail in production)')
    }
}).catch(err => {
    console.error('❌ Email initialization error:', err.message)
})

// CRITICAL: Handle OPTIONS (preflight) requests FIRST, before any other middleware
app.use((req, res, next) => {
    // Set CORS headers on EVERY request
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization')
    res.setHeader('Access-Control-Max-Age', '86400')
    
    // If it's a preflight request, respond immediately with 200
    if (req.method === 'OPTIONS') {
        console.log(`✅ OPTIONS request handled for: ${req.path}`)
        return res.status(200).end()
    }
    
    next()
})

// CORS middleware (additional layer)
app.use(cors({
    origin: '*',
    credentials: false
}))

// Security middleware (AFTER CORS handling)
app.use(helmet({
    crossOriginResourcePolicy: false,
    crossOriginEmbedderPolicy: false
}))

// Body parser middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path} - ${req.ip}`)
    next()
})

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        status: 'ok',
        message: 'COJO Email API is running',
        version: '1.0.0',
        endpoints: {
            health: '/health',
            contact: 'POST /api/contact'
        },
        timestamp: new Date().toISOString()
    })
})

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'COJO Email API is running',
        timestamp: new Date().toISOString()
    })
})

// API routes - handle both with and without trailing slash
app.use('/api', contactRoutes)

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found',
        path: req.path
    })
})

// Global error handler
app.use((err, req, res, next) => {
    console.error('Error:', err.message)
    
    if (err.message === 'Not allowed by CORS') {
        return res.status(403).json({
            success: false,
            message: 'Access denied',
            error: 'CORS_ERROR'
        })
    }

    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    })
})

// Export the app for Vercel serverless functions
module.exports = app

// Only start the server if running locally (not on Vercel)
if (require.main === module) {
    const startServer = async () => {
        try {
            // Verify email configuration
            const emailReady = await verifyConnection()
            
            if (!emailReady && process.env.NODE_ENV === 'production') {
                console.error('❌ Failed to start: Email service not configured properly')
                process.exit(1)
            }

            app.listen(PORT, () => {
                console.log(`\n🚀 Server is running on port ${PORT}`)
                console.log(`📧 Email service: ${emailReady ? 'Ready' : 'Not configured (dev mode)'}`)
                console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`)
                console.log(`\n📍 Endpoints:`)
                console.log(`   GET  /health - Health check`)
                console.log(`   POST /api/contact - Send contact email`)
                console.log(`\n✨ COJO Email API ready!\n`)
            })
        } catch (error) {
            console.error('❌ Failed to start server:', error)
            process.exit(1)
        }
    }

    startServer()
}
