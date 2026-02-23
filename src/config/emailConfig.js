const { Resend } = require('resend')

// Initialize Resend client
const resend = new Resend(process.env.RESEND_API_KEY)

// Verify Resend connection
const verifyConnection = async () => {
    if (!process.env.RESEND_API_KEY) {
        console.error('❌ RESEND_API_KEY is not set')
        return false
    }
    
    try {
        // Resend doesn't have a verify method, but we can check if API key is set
        // The actual verification will happen on first email send
        console.log('✅ Resend API key configured')
        return true
    } catch (error) {
        console.error('❌ Resend configuration failed:', error.message)
        return false
    }
}

module.exports = {
    resend,
    verifyConnection
}
