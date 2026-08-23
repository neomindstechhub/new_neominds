# SMTP Email Setup Guide

This guide will help you configure SMTP email sending for your contact form using a Vercel serverless function.

## ✅ What's Already Set Up

- ✅ Serverless API endpoint (`api/send-email.ts`)
- ✅ Contact form connected to API
- ✅ Error handling and success notifications
- ✅ Form validation
- ✅ Gmail SMTP configuration ready

## 📋 Step 1: Gmail SMTP Configuration

Based on your previous setup, we'll use Gmail SMTP:

- **SMTP Host:** `smtp.gmail.com`
- **SMTP Port:** `587` (TLS) - Recommended
- **Email:** `neominds90@gmail.com`
- **Requires:** Gmail App Password (NOT your regular password)

## 🔐 Step 2: Get Gmail App Password

**IMPORTANT:** Gmail requires an App Password, not your regular password!

1. Go to your Google Account: [https://myaccount.google.com/](https://myaccount.google.com/)
2. Click **Security** → **2-Step Verification** (enable if not already enabled)
3. Scroll down and click **App Passwords**
4. Select **Mail** and **Other (Custom name)**
5. Enter "neominds website" as the name
6. Click **Generate**
7. **Copy the 16-character password** (looks like: `abcd efgh ijkl mnop`)
   - Remove spaces when using it

## ⚙️ Step 3: Configure Vercel Environment Variables

### For Vercel Deployment:

1. Go to your Vercel project dashboard: [https://vercel.com/dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click **Settings** → **Environment Variables**
4. Add these variables (one by one):

**Variable 1:**
- **Key:** `SMTP_HOST`
- **Value:** `smtp.gmail.com`
- **Environment:** Production, Preview, Development (select all)

**Variable 2:**
- **Key:** `SMTP_PORT`
- **Value:** `587`
- **Environment:** Production, Preview, Development (select all)

**Variable 3:**
- **Key:** `SMTP_USER`
- **Value:** `neominds90@gmail.com`
- **Environment:** Production, Preview, Development (select all)

**Variable 4:**
- **Key:** `SMTP_PASS`
- **Value:** `your_16_character_app_password` (paste your Gmail App Password here, no spaces)
- **Environment:** Production, Preview, Development (select all)
- ⚠️ **Keep this secret!** Never share this password.

**Variable 5:**
- **Key:** `TO_EMAIL`
- **Value:** `neominds90@gmail.com`
- **Environment:** Production, Preview, Development (select all)

### Quick Copy-Paste (for reference):
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=neominds90@gmail.com
SMTP_PASS=your_app_password_here
TO_EMAIL=neominds90@gmail.com
```

### For Local Development:

Create a `.env.local` file in the root directory:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=neominds90@gmail.com
SMTP_PASS=your_app_password_here
TO_EMAIL=neominds90@gmail.com
```

**Important:** Add `.env.local` to `.gitignore` to keep your credentials secure!

## 🧪 Step 4: Test the Form

1. Deploy to Vercel (or run locally with `npm run dev`)
2. Go to the Contact page
3. Fill out and submit the form
4. Check your email inbox (`neominds90@gmail.com`)

## 🔒 Security Best Practices

1. **Never commit credentials to Git**
   - Add `.env.local` to `.gitignore`
   - Use Vercel environment variables for production

2. **Use App Passwords (Gmail)**
   - Don't use your regular Gmail password
   - Generate a dedicated App Password

3. **Rotate passwords regularly**
   - Update App Passwords every few months

## 🐛 Troubleshooting

### "SMTP configuration missing"
- Make sure all environment variables are set in Vercel
- Check variable names are exactly: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`

### "Authentication failed"
- For Gmail: Make sure you're using an App Password, not your regular password
- Check that 2-Step Verification is enabled
- Verify your email and password are correct

### "Connection timeout"
- Check your SMTP host and port are correct
- Try port `465` with SSL if `587` doesn't work
- Check firewall/network settings

### "Emails not received"
- Check spam folder
- Verify `TO_EMAIL` is set correctly
- Check Vercel function logs for errors

## 📊 Monitoring

- Check Vercel dashboard → **Functions** → **send-email** for logs
- Monitor email delivery rates
- Set up error alerts if needed

## 🚀 Deployment

After setting environment variables in Vercel:
1. Push your code to GitHub
2. Vercel will automatically deploy
3. Test the contact form on your live site

## 💡 Alternative: Use Resend (Easier Setup)

If SMTP is too complex, consider using [Resend](https://resend.com):
- Free tier: 3,000 emails/month
- Simpler API
- Better deliverability
- No SMTP configuration needed

Would you like me to set up Resend instead? It's easier and more reliable!

