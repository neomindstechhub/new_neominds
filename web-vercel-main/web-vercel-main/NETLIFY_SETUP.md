# Netlify Deployment Guide

This guide will help you deploy the neominds website to Netlify.

## ✅ What's Already Set Up

- ✅ `netlify.toml` configuration file
- ✅ Netlify Function for email sending (`netlify/functions/send-email.ts`)
- ✅ Build configuration
- ✅ SPA routing redirects
- ✅ CORS headers configured

## 📋 Step 1: Install Dependencies

Make sure you have all dependencies installed:

```bash
npm install
```

This will install:
- `@netlify/functions` - For Netlify serverless functions
- `nodemailer` - For sending emails via SMTP

## 🚀 Step 2: Deploy to Netlify

### Option A: Deploy via Netlify Dashboard (Recommended)

1. **Push your code to GitHub** (if not already done):
   ```bash
   git add .
   git commit -m "Prepare for Netlify deployment"
   git push origin main
   ```

2. **Go to Netlify Dashboard**: https://app.netlify.com

3. **Click "Add new site" → "Import an existing project"**

4. **Connect to GitHub** and select your repository: `neominds90-design/website`

5. **Configure build settings** (usually auto-detected):
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Base directory**: (leave empty)

6. **Click "Deploy site"**

### Option B: Deploy via Netlify CLI

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Initialize and deploy**:
   ```bash
   netlify init
   netlify deploy --prod
   ```

## ⚙️ Step 3: Configure Environment Variables

**IMPORTANT:** Environment variables must be added BEFORE the first deployment, or you need to redeploy after adding them. Variables starting with `VITE_` are embedded at build time.

1. Go to **Netlify Dashboard** → Your Site → **Site Settings** → **Environment Variables**

2. Add these variables (one by one):

| Variable Name | Value | Scopes |
|--------------|-------|--------|
| `VITE_GROQ_API_KEY` | `gsk_your_groq_api_key_here` | All scopes |
| `SMTP_HOST` | `smtp.gmail.com` | All scopes |
| `SMTP_PORT` | `587` | All scopes |
| `SMTP_USER` | `neominds90@gmail.com` | All scopes |
| `SMTP_PASS` | `your_gmail_app_password` | All scopes |
| `TO_EMAIL` | `neominds90@gmail.com` | All scopes |

**Note:** `VITE_GROQ_API_KEY` is required for the chatbot to work. Make sure to add it and redeploy if you've already deployed the site.

### Getting Gmail App Password

1. Go to: https://myaccount.google.com/apppasswords
2. Enable 2-Step Verification if not already enabled
3. Create an App Password:
   - Select "Mail" and "Other (Custom name)"
   - Name it "neominds website"
   - Click "Generate"
   - Copy the 16-character password (remove spaces when using it)

## 🔄 Step 4: Redeploy After Adding Variables

**CRITICAL:** After adding environment variables (especially `VITE_*` variables), you MUST redeploy:

1. Go to **Deploys** tab
2. Click **Trigger deploy** → **Clear cache and deploy site**

**Why?** Variables starting with `VITE_` are embedded into the build at build time. If you add them after deployment, you must rebuild the site.

Alternatively, push a new commit to trigger auto-deploy.

## 🧪 Step 5: Test the Deployment

1. Visit your Netlify site URL (e.g., `https://your-site-name.netlify.app`)
2. Test the contact form
3. Check that emails are being sent

## 📁 Project Structure

```
neominds-main/
├── netlify.toml              # Netlify configuration
├── netlify/
│   └── functions/
│       ├── send-email.ts     # Email sending function
│       └── package.json      # Function dependencies
├── src/                      # React source code
├── public/                   # Static assets
└── dist/                     # Build output (generated)
```

## 🔧 Build Configuration

The `netlify.toml` file contains:

- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **SPA redirects**: All routes redirect to `index.html` for React Router
- **Function directory**: `netlify/functions`
- **Security headers**: XSS protection, frame options, etc.
- **CORS headers**: For API endpoints

## 🐛 Troubleshooting

### Build Fails

- Check Netlify build logs in the Deploys tab
- Ensure all dependencies are in `package.json`
- Verify Node version (should be 18+)

### Contact Form Not Working

- Check environment variables are set correctly
- Verify SMTP credentials (especially `SMTP_PASS`)
- Check Netlify Function logs in the Functions tab
- Ensure function is deployed (check Functions tab)

### Routing Issues

- Verify `netlify.toml` has the redirect rule
- Check that all routes redirect to `/index.html`

### Email Not Sending

- Verify `SMTP_PASS` is a Gmail App Password (not regular password)
- Check Netlify Function logs for error messages
- Ensure 2-Step Verification is enabled on Gmail account

## 📊 Monitoring

- **Function Logs**: Netlify Dashboard → Functions → send-email → View logs
- **Build Logs**: Deploys tab → Click on deployment → View build log
- **Site Analytics**: Analytics tab (if enabled)

## 🔒 Security Best Practices

1. **Never commit credentials** - All sensitive data should be in Netlify environment variables
2. **Use App Passwords** - Don't use your regular Gmail password
3. **Rotate passwords** - Update App Passwords regularly
4. **Review function logs** - Monitor for any suspicious activity

## 🚀 Custom Domain Setup

1. Go to **Site Settings** → **Domain management**
2. Click **Add custom domain**
3. Follow Netlify's DNS setup instructions
4. Update DNS records at your domain registrar

## 📝 Additional Notes

- Netlify Functions have a 10-second timeout on the free tier (26 seconds on Pro)
- The function automatically handles CORS
- All environment variables are encrypted and secure
- Netlify provides automatic HTTPS certificates

## 🆘 Support

If you encounter issues:
1. Check Netlify Function logs
2. Review build logs
3. Verify environment variables
4. Test locally with `netlify dev`

---

**Your site is now ready to deploy on Netlify! 🎉**

