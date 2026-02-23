const { resend } = require('../config/emailConfig')
const { getAdminNotificationEmail, getAutoReplyEmail } = require('../utils/emailTemplates')

const sendContactEmail = async (req, res) => {
    try {
        const { name, email, phone, message } = req.body

        // Prepare form data with metadata
        const formData = {
            name,
            email,
            phone,
            message,
            timestamp: new Date().toLocaleString('en-US', { 
                timeZone: 'America/Chicago',
                dateStyle: 'full',
                timeStyle: 'long'
            }),
            ip: req.ip || req.connection.remoteAddress
        }

        const fromName = process.env.EMAIL_FROM_NAME || 'COJO LLC'
        const fromEmail = process.env.EMAIL_FROM || 'contactme@cojollc.com'
        const toEmail = process.env.EMAIL_TO || 'contactme@cojollc.com'

        // Email to admin (organization)
        const adminEmail = getAdminNotificationEmail(formData)
        
        // Auto-reply email to sender
        const autoReply = getAutoReplyEmail(formData)

        // Send both emails using Resend
        const [adminResult, autoReplyResult] = await Promise.all([
            // Email to organization
            resend.emails.send({
                from: `${fromName} <${fromEmail}>`,
                to: toEmail,
                subject: adminEmail.subject,
                text: adminEmail.text,
                html: adminEmail.html
            }),
            // Auto-reply to sender
            resend.emails.send({
                from: `${fromName} <${fromEmail}>`,
                to: email,
                subject: autoReply.subject,
                text: autoReply.text,
                html: autoReply.html
            })
        ])

        console.log('✅ Emails sent successfully')
        console.log('Admin notification:', adminResult.data?.id)
        console.log('Auto-reply:', autoReplyResult.data?.id)

        res.status(200).json({
            success: true,
            message: 'Thank you for your message! We will respond within 24-48 hours.'
        })
    } catch (error) {
        console.error('❌ Error sending email:', error)

        // Send appropriate error response
        if (error.message?.includes('API key') || error.message?.includes('authentication')) {
            res.status(500).json({
                success: false,
                message: 'Email service authentication failed. Please contact us directly.',
                error: 'EMAIL_AUTH_ERROR'
            })
        } else if (error.message?.includes('domain') || error.message?.includes('verification')) {
            res.status(500).json({
                success: false,
                message: 'Email domain not verified. Please contact us directly.',
                error: 'EMAIL_DOMAIN_ERROR'
            })
        } else {
            res.status(500).json({
                success: false,
                message: 'Failed to send message. Please try again or email us directly at contactme@cojollc.com',
                error: 'EMAIL_SEND_ERROR'
            })
        }
    }
}

module.exports = {
    sendContactEmail
}
