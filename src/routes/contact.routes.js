const express = require('express')
const router = express.Router()
const { sendContactEmail } = require('../controllers/contactController')
const { contactValidationRules, validate } = require('../middleware/validateContact')
const { contactLimiter, dailyLimiter } = require('../middleware/rateLimiter')

// POST /api/contact - Send contact form email
// Note: OPTIONS requests are handled globally in server.js
// Handle both /contact and /contact/ (with and without trailing slash)
const contactHandler = [
    contactLimiter,           // Apply hourly rate limit
    dailyLimiter,             // Apply daily rate limit
    contactValidationRules,   // Validate input
    validate,                 // Check validation results
    sendContactEmail          // Handle the request
]

router.post('/contact', contactHandler)
router.post('/contact/', contactHandler)

module.exports = router
