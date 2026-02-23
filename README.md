# COJO Email API Backend

Email service backend for COJO LLC contact form.

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- Resend account with API key
- npm or yarn

### Local Development

1. **Install dependencies:**
```bash
cd server
npm install
```

2. **Create `.env` file:** (see Configuration section below)
```bash
cp .env.example .env
# Edit .env with your credentials
```

3. **Run development server:**
```bash
npm run dev
```

Server will start on `http://localhost:3001`

### Testing

```bash
# Health check
curl http://localhost:3001/health

# Test contact endpoint (replace with your data)
curl -X POST http://localhost:3001/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "555-1234",
    "message": "This is a test message"
  }'
```

## 📧 Resend Setup

### Step 1: Create Resend Account
1. Go to [Resend](https://resend.com) and sign up
2. Verify your domain (cojollc.com) in the Resend dashboard
3. Add DNS records as instructed by Resend

### Step 2: Get API Key
1. Go to [Resend API Keys](https://resend.com/api-keys)
2. Create a new API key
3. Copy the API key (starts with `re_`)
4. Use this in `RESEND_API_KEY` environment variable

## ⚙️ Configuration

### Local Development (.env file)
Create `server/.env`:

```env
# Server
PORT=3001
NODE_ENV=development

# Resend API Configuration
RESEND_API_KEY=re_your_api_key_here

# Email Configuration
EMAIL_FROM=contactme@cojollc.com
EMAIL_FROM_NAME=COJO LLC
EMAIL_TO=contactme@cojollc.com

# Frontend URLs (for CORS)
FRONTEND_URL=https://www.cojollc.com
FRONTEND_URL_SECURE=https://www.cojollc.com
LOCAL_URL=http://localhost:3000

# Rate Limiting
MAX_EMAILS_PER_HOUR=5
MAX_EMAILS_PER_DAY=20
```

### Production (Vercel/Heroku)

Set environment variables:

```bash
# Vercel
vercel env add RESEND_API_KEY
vercel env add EMAIL_FROM
vercel env add EMAIL_FROM_NAME
vercel env add EMAIL_TO

# Or Heroku
heroku config:set NODE_ENV=production
heroku config:set RESEND_API_KEY=re_your_api_key_here
heroku config:set EMAIL_FROM=contactme@cojollc.com
heroku config:set EMAIL_FROM_NAME="COJO LLC"
heroku config:set EMAIL_TO=contactme@cojollc.com
heroku config:set FRONTEND_URL=https://www.cojollc.com
heroku config:set FRONTEND_URL_SECURE=https://www.cojollc.com
heroku config:set MAX_EMAILS_PER_HOUR=5
heroku config:set MAX_EMAILS_PER_DAY=20
```

## 🌐 Deployment to Heroku

### Option 1: From Server Directory (Separate Repo)

```bash
cd server
git init
git add .
git commit -m "Initial commit"

# Create Heroku app
heroku create afroscapescurls-api

# Set environment variables (see Configuration section above)

# Deploy
git push heroku main

# Check logs
heroku logs --tail
```

### Option 2: From Main Repo (Git Subtree)

```bash
# From project root
cd /path/to/afroscapescurls

# Create Heroku app
heroku create afroscapescurls-api

# Set environment variables

# Deploy only server folder
git subtree push --prefix server heroku main

# Or force push if needed
git push heroku `git subtree split --prefix server main`:main --force
```

### Verify Deployment

```bash
# Check status
heroku ps

# Check logs
heroku logs --tail

# Test endpoint
curl https://afroscapescurls-api.herokuapp.com/health
```

## 📡 API Endpoints

### GET /health
Health check endpoint

**Response:**
```json
{
  "status": "ok",
  "message": "COJO Email API is running",
  "timestamp": "2026-01-29T..."
}
```

### POST /api/contact
Send contact form email

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "555-1234" (optional),
  "message": "Your message here"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Thank you for your message! We will respond within 24-48 hours."
}
```

**Error Response (400/429/500):**
```json
{
  "success": false,
  "message": "Error description",
  "error": "ERROR_CODE"
}
```

## 🛡️ Security Features

- **Rate Limiting**: 5 emails/hour, 20/day per IP
- **Input Validation**: All fields validated and sanitized
- **CORS Protection**: Only whitelisted domains allowed
- **Helmet.js**: Security headers
- **Error Handling**: No sensitive info leaked

## 📊 Monitoring

View logs:
```bash
heroku logs --tail -a afroscapescurls-api
```

Check dyno status:
```bash
heroku ps -a afroscapescurls-api
```

## 🐛 Troubleshooting

### Email not sending
- Check RESEND_API_KEY is correct
- Verify domain (cojollc.com) is verified in Resend dashboard
- Check that contactme@cojollc.com is a valid sender email
- Check deployment logs for auth errors

### CORS errors
- Verify frontend URL is in CORS whitelist
- Check environment variables are set
- Ensure HTTPS for production

### Rate limit issues
- Adjust `MAX_EMAILS_PER_HOUR` env var
- Check if IP is being blocked unfairly

## 💰 Cost

- Vercel: Free tier available
- Resend: Free tier (3,000 emails/month), then $20/month for 50,000 emails
- Total: **Free** (up to 3,000 emails/month)

## 📝 License

Proprietary - COJO LLC
