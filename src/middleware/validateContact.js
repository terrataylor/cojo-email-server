const { body, validationResult } = require('express-validator')

// Validation rules for contact form
const contactValidationRules = [
    body('name')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Name must be between 2 and 100 characters')
        .matches(/^[a-zA-Z\s'-]+$/)
        .withMessage('Name can only contain letters, spaces, hyphens, and apostrophes'),

    body('email')
        .trim()
        .isEmail()
        .withMessage('Please provide a valid email address')
        .isLength({ max: 100 })
        .withMessage('Email must not exceed 100 characters')
        .normalizeEmail(),

    body('phone')
        .optional({ checkFalsy: true })
        .trim()
        .matches(/^[\d\s\-\+\(\)]+$/)
        .withMessage('Phone number contains invalid characters')
        .isLength({ min: 10, max: 20 })
        .withMessage('Phone number must be between 10 and 20 characters'),

    body('message')
        .optional({ checkFalsy: true })
        .trim()
        .isLength({ min: 0, max: 1000 })
        .withMessage('Message must not exceed 1000 characters')
        .matches(/^[a-zA-Z0-9\s.,!?'"\-\n\r@#$%&*()+=[\]{}:;/\\]*$/)
        .withMessage('Message contains invalid characters')
]

// Middleware to check validation results
const validate = (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array().map((err) => ({
                field: err.path,
                message: err.msg
            }))
        })
    }
    next()
}

module.exports = {
    contactValidationRules,
    validate
}
