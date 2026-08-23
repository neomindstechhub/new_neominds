# Migration Guide: Netlify → Vercel

This guide documents the migration from Netlify to Vercel hosting platform.

## ✅ Changes Made

### 1. Contact Form API Endpoint
- **Before:** `/.netlify/functions/send-email`
- **After:** `/api/send-email`
- **File:** `src/pages/Contact.tsx`

### 2. Error Messages Updated
- **Before:** References to "Netlify environment variables"
- **After:** References to "Vercel environment variables"
- **File:** `src/components/Chatbot.tsx`

### 3. Vercel Configuration Enhanced
- Added security headers (X-Frame-Options, X-XSS-Protection, etc.)
- Added CORS headers for API routes
- **File:** `vercel.json`

## 🚀 Deployment Steps

### Step 1: Connect to Vercel

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Link your project**:
   ```bash
   vercel link
   ```

   Or deploy directly:
   ```bash
   vercel
   ```

### Step 2: Set Environment Variables

Go to **Vercel Dashboard** → Your Project → **Settings** → **Environment Variables**

Add the following variables:

#### Required:
- `VITE_GROQ_API_KEY` - Your Groq API key for the chatbot

#### Optional (for email functionality):
- `SMTP_HOST` - SMTP server (default: smtp.gmail.com)
- `SMTP_PORT` - SMTP port (default: 587)
- `SMTP_USER` - SMTP username (default: neominds90@gmail.com)
- `SMTP_PASS` - SMTP password (required for email to work)
- `TO_EMAIL` - Recipient email (default: neominds90@gmail.com)

**Note:** After adding environment variables, you need to redeploy for changes to take effect.

### Step 3: Deploy

#### Option A: Via Vercel Dashboard
1. Push your code to GitHub/GitLab/Bitbucket
2. Import project in Vercel Dashboard
3. Vercel will auto-detect settings and deploy

#### Option B: Via Vercel CLI
```bash
vercel --prod
```

### Step 4: Verify Deployment

1. **Check API Endpoint:**
   - Visit: `https://your-domain.vercel.app/api/send-email`
   - Should return 405 (Method Not Allowed) for GET requests (this is expected)

2. **Test Contact Form:**
   - Fill out the contact form on your site
   - Submit and verify email is sent

3. **Test Chatbot:**
   - Open chatbot
   - Verify it connects to Groq API

## 📁 File Structure

### Vercel API Route
- **Location:** `api/send-email.ts`
- **Endpoint:** `/api/send-email`
- **Method:** POST
- **Function:** Handles contact form submissions and sends emails via SMTP

### Vercel Configuration
- **File:** `vercel.json`
- **Purpose:** SPA routing, security headers, CORS configuration

## 🔄 What's Different from Netlify?

### API Routes
- **Netlify:** Functions in `netlify/functions/` directory
- **Vercel:** API routes in `api/` directory

### Configuration
- **Netlify:** `netlify.toml`
- **Vercel:** `vercel.json`

### Environment Variables
- **Netlify:** Set in Netlify Dashboard → Site Settings → Environment Variables
- **Vercel:** Set in Vercel Dashboard → Project Settings → Environment Variables

### Build & Deploy
- **Netlify:** `netlify deploy --prod`
- **Vercel:** `vercel --prod` or auto-deploy from Git

## 🗑️ Files No Longer Needed (Optional Cleanup)

These files are Netlify-specific and can be removed if you're fully migrating:

- `netlify.toml` - Netlify configuration
- `netlify/functions/` - Netlify serverless functions directory
- `public/_redirects` - Netlify redirects file (Vercel uses vercel.json)

**Note:** You can keep these files if you want to maintain compatibility with both platforms, but they won't be used on Vercel.

## 🧪 Local Development

### Using Vercel CLI

1. **Start Vercel Dev Server:**
   ```bash
   npm run dev:vercel
   ```
   or
   ```bash
   vercel dev
   ```

2. **This will:**
   - Start local dev server
   - Proxy API routes (`/api/*`)
   - Load environment variables from `.env.local`

### Using Standard Vite Dev Server

```bash
npm run dev
```

**Note:** API routes won't work with standard Vite dev server. Use `vercel dev` for full functionality.

## 🔐 Environment Variables for Local Development

Create `.env.local` file in project root:

```env
VITE_GROQ_API_KEY=your_groq_api_key_here
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=neominds90@gmail.com
SMTP_PASS=your_app_password_here
TO_EMAIL=neominds90@gmail.com
```

**Note:** `.env.local` is gitignored and won't be committed.

## ✅ Verification Checklist

- [ ] Contact form submits successfully
- [ ] Emails are received
- [ ] Chatbot works correctly
- [ ] All pages load properly
- [ ] API routes respond correctly
- [ ] Environment variables are set
- [ ] Security headers are applied
- [ ] CORS is configured correctly

## 🆘 Troubleshooting

### API Route Returns 404
- Ensure `api/send-email.ts` exists
- Check that route is `/api/send-email` (not `/api/send-email.ts`)
- Redeploy after making changes

### Email Not Sending
- Verify `SMTP_PASS` environment variable is set
- Check Vercel function logs: Dashboard → Functions → View Logs
- Ensure using Gmail App Password (not regular password)

### Environment Variables Not Working
- Variables must be set in Vercel Dashboard
- Redeploy after adding variables
- Use `vercel env pull` to sync local `.env.local`

### CORS Errors
- Check `vercel.json` headers configuration
- Verify API route sets CORS headers correctly

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel API Routes](https://vercel.com/docs/functions/serverless-functions)
- [Vercel Environment Variables](https://vercel.com/docs/environment-variables)

## 🎉 Migration Complete!

Your site is now fully configured for Vercel hosting. The migration maintains all functionality while switching to Vercel's platform.

