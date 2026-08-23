# ✅ Vercel Deployment Checklist

## Pre-Deployment Checklist

### 1. Code Changes ✅
- [x] Removed Netlify-specific files (`netlify.toml`, `netlify/functions/`, `public/_redirects`)
- [x] Removed `@netlify/functions` dependency from `package.json`
- [x] Updated Contact form to use `/api/send-email` endpoint
- [x] Updated Chatbot error messages to reference Vercel
- [x] Enhanced `vercel.json` with security headers and CORS

### 2. API Routes ✅
- [x] `api/send-email.ts` - SMTP email functionality configured
- [x] Proper error handling and CORS headers
- [x] Environment variable validation

### 3. Configuration Files ✅
- [x] `vercel.json` - SPA routing, security headers, CORS configured
- [x] `package.json` - Clean dependencies (no Netlify packages)

---

## 🚀 Deployment Steps

### Step 1: Install Dependencies
```bash
npm install
```

**Note:** The `@netlify/functions` package has been removed. Run `npm install` to update your `node_modules`.

### Step 2: Connect to Vercel

#### Option A: Via Vercel Dashboard (Recommended)
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New Project"**
3. Import your Git repository (GitHub/GitLab/Bitbucket)
4. Vercel will auto-detect:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

#### Option B: Via Vercel CLI
```bash
# Install Vercel CLI globally (if not already installed)
npm install -g vercel

# Login to Vercel
vercel login

# Link project (first time)
vercel link

# Deploy to production
vercel --prod
```

### Step 3: Set Environment Variables

Go to **Vercel Dashboard** → Your Project → **Settings** → **Environment Variables**

#### Required Variables:

**1. Chatbot (Groq API)**
```
VITE_GROQ_API_KEY=your_groq_api_key_here
```
- Get your API key from: https://console.groq.com/
- This enables the AI chatbot functionality

**2. Email (SMTP) - Required for Contact Form**
```
SMTP_PASS=your_gmail_app_password
```
- Get Gmail App Password: https://myaccount.google.com/apppasswords
- **Important:** Use App Password, not your regular Gmail password

#### Optional Variables (with defaults):

```
SMTP_HOST=smtp.gmail.com          # Default: smtp.gmail.com
SMTP_PORT=587                     # Default: 587
SMTP_USER=neominds90@gmail.com    # Default: neominds90@gmail.com
TO_EMAIL=neominds90@gmail.com     # Default: neominds90@gmail.com
```

**After adding environment variables:**
- Click **"Redeploy"** or wait for next deployment
- Environment variables are only applied on new deployments

### Step 4: Deploy

#### Automatic Deployment (via Git)
- Push changes to your repository
- Vercel will automatically deploy

#### Manual Deployment
```bash
vercel --prod
```

---

## ✅ Post-Deployment Verification

### 1. Website Functionality
- [ ] Homepage loads correctly
- [ ] All pages are accessible
- [ ] Navigation works
- [ ] Mobile responsive design works
- [ ] PWA features work (if configured)

### 2. Chatbot Testing
- [ ] Chatbot opens/closes correctly
- [ ] Chatbot responds to questions
- [ ] Streaming responses work
- [ ] Follow-up suggestions appear
- [ ] Smart navigation works (e.g., asking about courses navigates to /courses)

**Test Questions:**
- "What courses do you offer?"
- "Tell me about placements"
- "What is neominds TechHub?"

**If chatbot doesn't work:**
- Verify `VITE_GROQ_API_KEY` is set in Vercel environment variables
- Check browser console for errors
- Verify API key is valid at https://console.groq.com/

### 3. Contact Form Testing
- [ ] Form validation works
- [ ] Form submits successfully
- [ ] Success toast notification appears
- [ ] Email is received at `TO_EMAIL`
- [ ] Email contains correct information

**Test Form Submission:**
1. Fill out all fields
2. Select inquiry type
3. Submit form
4. Check email inbox

**If email doesn't work:**
- Verify `SMTP_PASS` is set in Vercel environment variables
- Ensure you're using Gmail App Password (not regular password)
- Check Vercel Function logs: Dashboard → Functions → View Logs
- Verify `SMTP_USER` matches the Gmail account

### 4. API Endpoint Testing
- [ ] `/api/send-email` endpoint exists
- [ ] Returns 405 for GET requests (expected)
- [ ] Returns 400 for invalid POST requests
- [ ] Returns 200 for valid POST requests

**Test API:**
```bash
# Should return 405 (Method Not Allowed)
curl https://your-domain.vercel.app/api/send-email

# Should return 400 (Bad Request - missing fields)
curl -X POST https://your-domain.vercel.app/api/send-email \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 5. SEO & Performance
- [ ] Meta tags are present
- [ ] Structured data (JSON-LD) is present
- [ ] Sitemap.xml is accessible
- [ ] Robots.txt is accessible
- [ ] Page load speed is acceptable
- [ ] Images are optimized

---

## 🔧 Troubleshooting

### Chatbot Issues

**Problem:** Chatbot shows "API key not found" error
- **Solution:** Set `VITE_GROQ_API_KEY` in Vercel environment variables and redeploy

**Problem:** Chatbot doesn't respond
- **Solution:** 
  - Check browser console for errors
  - Verify API key is valid
  - Check Groq API status: https://status.groq.com/

**Problem:** Chatbot responds but navigation doesn't work
- **Solution:** Check that routes are properly configured in `App.tsx`

### Email Issues

**Problem:** Contact form shows error "SMTP password not configured"
- **Solution:** Set `SMTP_PASS` in Vercel environment variables and redeploy

**Problem:** Email authentication fails
- **Solution:** 
  - Use Gmail App Password (not regular password)
  - Enable 2-factor authentication on Gmail account
  - Generate new App Password: https://myaccount.google.com/apppasswords

**Problem:** Email not received
- **Solution:**
  - Check spam folder
  - Verify `TO_EMAIL` is correct
  - Check Vercel Function logs for errors
  - Verify SMTP settings are correct

**Problem:** CORS errors
- **Solution:** 
  - Verify `vercel.json` has CORS headers for `/api/*`
  - Check that API route sets CORS headers

### Deployment Issues

**Problem:** Build fails
- **Solution:**
  - Check build logs in Vercel Dashboard
  - Verify all dependencies are in `package.json`
  - Run `npm install` locally to check for errors

**Problem:** Routes return 404
- **Solution:**
  - Verify `vercel.json` has rewrite rule: `"source": "/(.*)", "destination": "/index.html"`
  - Check that `dist` folder contains `index.html`

**Problem:** Environment variables not working
- **Solution:**
  - Variables starting with `VITE_` are exposed to client-side
  - Server-side variables (like `SMTP_PASS`) are only available in API routes
  - Redeploy after adding environment variables

---

## 📋 Environment Variables Summary

### Client-Side (VITE_ prefix)
These are exposed to the browser:
- `VITE_GROQ_API_KEY` - Groq API key for chatbot

### Server-Side (API Routes only)
These are only available in `api/` directory:
- `SMTP_HOST` - SMTP server hostname
- `SMTP_PORT` - SMTP server port
- `SMTP_USER` - SMTP username
- `SMTP_PASS` - SMTP password (Gmail App Password)
- `TO_EMAIL` - Recipient email address

---

## 🎯 Quick Reference

### Vercel Dashboard Links
- **Projects:** https://vercel.com/dashboard
- **Environment Variables:** Project → Settings → Environment Variables
- **Deployments:** Project → Deployments
- **Function Logs:** Project → Functions → View Logs

### Important URLs
- **Groq Console:** https://console.groq.com/
- **Gmail App Passwords:** https://myaccount.google.com/apppasswords
- **Vercel Documentation:** https://vercel.com/docs

### Local Development
```bash
# Standard Vite dev server (API routes won't work)
npm run dev

# Vercel dev server (API routes work)
npm run dev:vercel
# or
vercel dev
```

---

## ✅ Final Checklist

Before going live:
- [ ] All environment variables are set
- [ ] Chatbot is tested and working
- [ ] Contact form is tested and emails are received
- [ ] All pages load correctly
- [ ] Mobile responsiveness verified
- [ ] SEO meta tags verified
- [ ] Performance is acceptable
- [ ] Error handling works correctly
- [ ] Analytics/tracking is configured (if applicable)

---

## 🎉 Deployment Complete!

Your website is now ready on Vercel! 

**Next Steps:**
1. Test all functionality thoroughly
2. Monitor Vercel Function logs for any issues
3. Set up custom domain (if needed)
4. Configure analytics (if needed)
5. Set up monitoring/alerts (if needed)

**Support:**
- Vercel Documentation: https://vercel.com/docs
- Vercel Support: https://vercel.com/support

