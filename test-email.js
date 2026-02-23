require('dotenv').config()
const { resend } = require('./src/config/emailConfig')

const sendTestEmail = async () => {
    console.log('\n🧪 Testing Email Configuration...\n')
    
    // Log current configuration (without exposing sensitive data)
    console.log('📋 Current Configuration:')
    console.log(`   - Resend API Key: ${process.env.RESEND_API_KEY ? '✅ SET' : '❌ NOT SET'}`)
    console.log(`   - From Email: ${process.env.EMAIL_FROM || 'contactme@cojollc.com'}`)
    console.log(`   - From Name: ${process.env.EMAIL_FROM_NAME || 'COJO LLC'}`)
    console.log(`   - To Email: ${process.env.EMAIL_TO || 'contactme@cojollc.com'}\n`)

    if (!process.env.RESEND_API_KEY) {
        console.error('❌ RESEND_API_KEY is not set in environment variables')
        console.error('   Please set RESEND_API_KEY in your .env file')
        process.exit(1)
    }

    try {
        // Send test email
        console.log('📧 Sending test email...')
        
        const fromName = process.env.EMAIL_FROM_NAME || 'COJO LLC'
        const fromEmail = process.env.EMAIL_FROM || 'contactme@cojollc.com'
        const toEmail = process.env.TEST_EMAIL || 'contactme@cojollc.com'
        
        const result = await resend.emails.send({
            from: `${fromName} <${fromEmail}>`,
            to: toEmail,
            subject: '✅ COJO Email Backend Test - Success!',
            text: `
Hello!

This is a test email from the COJO Email Backend.

✅ Email configuration is working correctly!

Configuration Details:
- From Email: ${fromEmail}
- From Name: ${fromName}
- Environment: ${process.env.NODE_ENV || 'development'}

If you're seeing this email, your email backend is ready to use for the contact form!

---
COJO LLC
Email Backend Test
            `,
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <style>
                        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                        .header { background-color: #222; color: #fff; padding: 20px; text-align: center; }
                        .content { background-color: #f9f9f9; padding: 30px; border: 1px solid #ddd; }
                        .success { background-color: #d4edda; border: 1px solid #c3e6cb; padding: 15px; margin: 20px 0; border-radius: 5px; }
                        .info { background-color: #f8f9fa; padding: 15px; margin: 20px 0; border-left: 4px solid #222; }
                        .footer { text-align: center; padding: 20px; color: #888; font-size: 12px; }
                        code { background-color: #e9ecef; padding: 2px 6px; border-radius: 3px; font-family: monospace; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h2>✅ Email Backend Test</h2>
                            <p style="margin: 0;">COJO LLC Contact Form System</p>
                        </div>
                        <div class="content">
                            <h3>Hello! 👋</h3>
                            <p>This is a test email from the COJO Email Backend.</p>
                            
                            <div class="success">
                                <strong>✅ Email configuration is working correctly!</strong>
                            </div>

                            <div class="info">
                                <h4>Configuration Details:</h4>
                                <ul>
                                    <li><strong>From Email:</strong> <code>${fromEmail}</code></li>
                                    <li><strong>From Name:</strong> <code>${fromName}</code></li>
                                    <li><strong>Environment:</strong> <code>${process.env.NODE_ENV || 'development'}</code></li>
                                </ul>
                            </div>

                            <p>If you're seeing this email, your email backend is ready to use for the contact form!</p>

                            <h4>Next Steps:</h4>
                            <ol>
                                <li>Deploy backend to Vercel: <code>vercel --prod</code></li>
                                <li>Test the contact form from the frontend</li>
                                <li>Verify emails are received in production</li>
                            </ol>
                        </div>
                        <div class="footer">
                            <p><strong>COJO LLC</strong></p>
                            <p>Email Backend Test System</p>
                        </div>
                    </div>
                </body>
                </html>
            `
        })

        console.log('✅ Test email sent successfully!\n')
        console.log('📬 Email ID:', result.data?.id)
        console.log(`📧 Sent to: ${toEmail}`)
        console.log(`📤 From: ${fromName} <${fromEmail}>`)
        console.log(`\n✨ Check your inbox at ${toEmail}!\n`)

    } catch (error) {
        console.error('\n❌ Test failed!\n')
        console.error('Error:', error.message)
        
        if (error.message?.includes('API key') || error.message?.includes('authentication')) {
            console.error('\n🔑 Authentication Error:')
            console.error('   - Check that RESEND_API_KEY is correct')
            console.error('   - Verify the API key is valid in your Resend dashboard')
        } else if (error.message?.includes('domain') || error.message?.includes('verification')) {
            console.error('\n🌐 Domain Verification Error:')
            console.error('   - Verify that cojollc.com is verified in your Resend dashboard')
            console.error('   - Make sure contactme@cojollc.com is a valid sender email')
        } else {
            console.error('\n❌ Error Details:')
            console.error('   - Check Resend API status')
            console.error('   - Verify domain and email configuration')
        }
        
        console.error('\n')
        process.exit(1)
    }
}

// Run the test
sendTestEmail()
