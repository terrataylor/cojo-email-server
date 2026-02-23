/**
 * Email template for notification to admin
 */
const getAdminNotificationEmail = (formData) => {
    const { name, email, phone, message, timestamp, ip } = formData

    return {
        subject: `New Contact Form Submission from ${name}`,
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background-color: #222; color: #d4af37; padding: 20px; text-align: center; }
                    .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
                    .field { margin-bottom: 15px; }
                    .label { font-weight: bold; color: #555; }
                    .value { padding: 5px; background-color: white; border-left: 3px solid #d4af37; padding-left: 10px; }
                    .message-box { background-color: white; padding: 15px; border: 1px solid #ddd; margin-top: 10px; }
                    .footer { text-align: center; padding: 20px; color: #888; font-size: 12px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h2>🆕 New Contact Form Submission</h2>
                    </div>
                    <div class="content">
                        <div class="field">
                            <div class="label">Name:</div>
                            <div class="value">${name}</div>
                        </div>
                        <div class="field">
                            <div class="label">Email:</div>
                            <div class="value"><a href="mailto:${email}">${email}</a></div>
                        </div>
                        <div class="field">
                            <div class="label">Phone:</div>
                            <div class="value">${phone || 'Not provided'}</div>
                        </div>
                        <div class="field">
                            <div class="label">Message:</div>
                            <div class="message-box">${message}</div>
                        </div>
                        <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">
                        <div class="field">
                            <div class="label">Submitted:</div>
                            <div class="value">${timestamp}</div>
                        </div>
                        ${ip ? `
                        <div class="field">
                            <div class="label">IP Address:</div>
                            <div class="value">${ip}</div>
                        </div>
                        ` : ''}
                    </div>
                    <div class="footer">
                        <p>This message was sent from the contact form at www.cojollc.com</p>
                    </div>
                </div>
            </body>
            </html>
        `,
        text: `
New Contact Form Submission

Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}

Message:
${message}

---
Submitted: ${timestamp}
${ip ? `IP Address: ${ip}` : ''}
        `
    }
}

/**
 * Auto-reply email template for the sender
 */
const getAutoReplyEmail = (formData) => {
    const { name, message } = formData

    return {
        subject: 'Thank you for contacting COJO LLC',
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background-color: #222; color: #d4af37; padding: 20px; text-align: center; }
                    .content { background-color: #f9f9f9; padding: 30px; border: 1px solid #ddd; }
                    .message-quote { background-color: white; padding: 15px; border-left: 4px solid #d4af37; margin: 20px 0; font-style: italic; }
                    .signature { margin-top: 30px; }
                    .footer { text-align: center; padding: 20px; color: #888; font-size: 12px; }
                    .social { margin-top: 15px; }
                    .social a { margin: 0 5px; text-decoration: none; color: #d4af37; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h2>COJO LLC</h2>
                    </div>
                    <div class="content">
                        <p>Dear ${name},</p>
                        <p>Thank you for reaching out to COJO LLC! We've received your message and will respond within 24-48 hours.</p>
                        
                        <p><strong>Your message:</strong></p>
                        <div class="message-quote">${message}</div>
                        
                        <p>If you need immediate assistance, please feel free to email us directly at <a href="mailto:CoJo.dreamhomes@gmail.com">CoJo.dreamhomes@gmail.com</a>.</p>
                        
                        <div class="signature">
                            <p style="margin-bottom: 5px;"><strong>Best regards,</strong></p>
                            <p style="margin-top: 0;">COJO LLC Team</p>
                            <p style="margin: 5px 0;"><a href="https://www.cojollc.com">www.cojollc.com</a></p>
                        </div>
                    </div>
                    <div class="footer">
                        <p style="font-size: 10px; margin-top: 10px;">This is an automated response. Please do not reply to this email.</p>
                    </div>
                </div>
            </body>
            </html>
        `,
        text: `
Dear ${name},

Thank you for reaching out to COJO LLC! We've received your message and will respond within 24-48 hours.

Your message:
"${message}"

If you need immediate assistance, please feel free to email us directly at contactme@cojollc.com.

Best regards,
COJO LLC Team
www.cojollc.com

---
This is an automated response. Please do not reply to this email.
        `
    }
}

module.exports = {
    getAdminNotificationEmail,
    getAutoReplyEmail
}
