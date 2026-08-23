# Contact Form Setup Guide

## ⚠️ Local Development Note

The contact form API (`/api/send-email`) is a **Vercel serverless function** and will **not work** with regular `npm run dev`. 

### Option 1: Test Locally with Vercel CLI (Recommended)

1. **Install Vercel CLI** (already installed):
   ```bash
   npm install -D vercel
   ```

2. **Run with Vercel dev server**:
   ```bash
   npm run dev:vercel
   ```
   
   This will:
   - Start Vite dev server on port 8080
   - Start Vercel serverless functions
   - Make `/api/send-email` work locally

3. **Login to Vercel** (first time only):
   ```bash
   npx vercel login
   ```

### Option 2: Deploy to Vercel

The contact form will work automatically when deployed to Vercel:

1. Push your code to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard:
   - `SMTP_HOST=smtp.gmail.com`
   - `SMTP_PORT=587`
   - `SMTP_USER=neominds90@gmail.com`
   - `SMTP_PASS=your_gmail_app_password`
   - `TO_EMAIL=neominds90@gmail.com`

4. Deploy - the form will work!

### Option 3: Use Regular Dev Server (Form Won't Work)

If you just want to work on the UI:

```bash
npm run dev
```

The form will show an error message explaining that it needs to be deployed to Vercel or run with `vercel dev`.

## ✅ Current Status

- ✅ Contact form UI is ready
- ✅ SMTP API endpoint created (`api/send-email.ts`)
- ✅ Error handling improved
- ⚠️ Needs Vercel deployment or `vercel dev` to work

## 🔧 Troubleshooting

### Error: "API endpoint not found"
- **Solution**: Use `npm run dev:vercel` or deploy to Vercel

### Error: "SMTP password not configured"
- **Solution**: Add `SMTP_PASS` environment variable in Vercel dashboard

### Error: "Authentication failed"
- **Solution**: Make sure you're using a Gmail App Password, not your regular password

## 📝 Environment Variables Needed (Vercel)

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=neominds90@gmail.com
SMTP_PASS=your_gmail_app_password_here
TO_EMAIL=neominds90@gmail.com
```

## 🚀 Quick Test

1. **For local testing with API**:
   ```bash
   npm run dev:vercel
   ```

2. **For UI development only**:
   ```bash
   npm run dev
   ```
   (Form will show helpful error message)

3. **For production**:
   - Deploy to Vercel
   - Add environment variables
   - Form will work automatically!

