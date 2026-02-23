const rateLimit = require('express-rate-limit')

// Rate limiter for contact form submissions
const contactLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: parseInt(process.env.MAX_EMAILS_PER_HOUR) || 5, // Max 5 emails per hour per IP
    message: {
        success: false,
        message: 'Too many contact form submissions from this IP address. Please try again later.',
        retryAfter: '1 hour'
    },
    standardHeaders: true,
    legacyHeaders: false,
    // Skip rate limiting for OPTIONS (preflight) requests
    skip: (req) => req.method === 'OPTIONS',
    handler: (req, res) => {
        res.status(429).json({
            success: false,
            message: 'Too many requests. Please try again in an hour.',
            error: 'RATE_LIMIT_EXCEEDED'
        })
    }
})

// Daily rate limiter
const dailyLimiter = rateLimit({
    windowMs: 24 * 60 * 60 * 1000, // 24 hours
    max: parseInt(process.env.MAX_EMAILS_PER_DAY) || 20, // Max 20 emails per day per IP
    message: {
        success: false,
        message: 'Daily limit exceeded for contact form submissions. Please try again tomorrow.',
        retryAfter: '24 hours'
    },
    // Skip rate limiting for OPTIONS (preflight) requests
    skip: (req) => req.method === 'OPTIONS',
    handler: (req, res) => {
        res.status(429).json({
            success: false,
            message: 'Daily limit exceeded. Please try again tomorrow.',
            error: 'DAILY_LIMIT_EXCEEDED'
        })
    }
})

module.exports = {
    contactLimiter,
    dailyLimiter
}
