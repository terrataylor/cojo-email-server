# CORS Error Fix Instructions

## Quick Fix: Redeploy Backend

1. **Navigate to the server directory:**
   ```bash
   cd server
   ```

2. **Deploy to Vercel:**
   ```bash
   vercel --prod
   ```

3. **Wait for deployment to complete**, then test the contact form again.

---

## What Was Changed

Added more allowed origins to the CORS configuration in `server/src/server.js`:
- `http://afroscapescurls.com`
- `https://afroscapescurls.com`
- `https://jaderogers.github.io` (if using GitHub Pages)

---

## If CORS Error Persists

### Option 1: Check Your Frontend URL

Open your browser's Developer Console (F12) and look for the CORS error. It will show what origin was blocked. For example:
```
⚠️  Blocked by CORS: https://your-actual-domain.com
```

### Option 2: Temporarily Allow All Origins (Testing Only)

If you need to test immediately, you can temporarily allow all origins:

1. Edit `server/src/server.js`
2. Find the CORS callback section (around line 33)
3. Change:
   ```javascript
   callback(new Error('Not allowed by CORS'))
   ```
   to:
   ```javascript
   callback(null, true)  // ⚠️ TESTING ONLY - allows all origins
   ```

4. Redeploy to Vercel

**⚠️ WARNING:** This makes your API accessible from ANY domain. Only use for testing, then revert it!

### Option 3: Add Your Specific Domain

If your frontend is at a specific URL, add it to the `allowedOrigins` array in `server/src/server.js`:

```javascript
const allowedOrigins = [
    // ... existing origins ...
    'https://your-actual-domain.com',  // Add your domain here
].filter(Boolean)
```

Then redeploy.

---

## Verify CORS Settings in Vercel

You can also check the Vercel logs to see what origin was blocked:

1. Go to your Vercel dashboard
2. Select your project
3. Go to "Deployments" → Click your deployment → "Function Logs"
4. Look for messages like `⚠️  Blocked by CORS: https://...`

---

## Current Allowed Origins

The backend currently allows requests from:
- `http://localhost:3000`
- `http://localhost:3001`
- `http://www.afroscapescurls.com`
- `https://www.afroscapescurls.com`
- `http://afroscapescurls.com`
- `https://afroscapescurls.com`
- `https://jaderogers.github.io`
- Any environment variables set in Vercel: `FRONTEND_URL`, `FRONTEND_URL_SECURE`, `LOCAL_URL`

---

## Next Steps

1. Redeploy the backend to Vercel
2. Test the contact form
3. If still getting CORS error, check the browser console for the blocked origin
4. Add that origin to the allowed list
5. Redeploy again

---

**Last Updated:** January 29, 2026
