# 🔐 Environment Variables Guide for Vercel

This guide lists all environment variables needed for your neominds TechHub website on Vercel.

---

## 📋 Required Environment Variables

### 1. **VITE_GROQ_API_KEY** (Required for Chatbot)

**Purpose:** Enables the AI chatbot functionality on your website.

**How to Get:**
1. Go to [Groq Console](https://console.groq.com/)
2. Sign up or log in
3. Navigate to **API Keys** section
4. Click **"Create API Key"**
5. Copy the generated API key

**Value Format:**
```
gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Where to Set:**
- Vercel Dashboard → Your Project → Settings → Environment Variables
- Add as: `VITE_GROQ_API_KEY`

**Note:** 
- Variables starting with `VITE_` are exposed to the client-side (browser)
- This is safe for Groq API key as it's meant to be used from the browser
- After adding, **redeploy** your project

---

### 2. **SMTP_PASS** (Required for Contact Form)

**Purpose:** Allows the contact form to send emails via SMTP.

**How to Get (Gmail App Password):**
1. Go to [Google Account](https://myaccount.google.com/)
2. Click **Security** in the left sidebar
3. Under **"Signing in to Google"**, enable **2-Step Verification** (if not already enabled)
4. Go back to Security page
5. Under **"Signing in to Google"**, click **"App passwords"**
6. Select **"Mail"** and **"Other (Custom name)"**
7. Enter name: "Vercel Contact Form"
8. Click **Generate**
9. Copy the 16-character password (it will look like: `abcd efgh ijkl mnop`)

**Value Format:**
```
abcdefghijklmnop
```
(Remove spaces if present)

**Where to Set:**
- Vercel Dashboard → Your Project → Settings → Environment Variables
- Add as: `SMTP_PASS`

**Important:**
- ⚠️ **DO NOT** use your regular Gmail password
- ⚠️ **MUST** use App Password (16 characters)
- This is a server-side variable (not exposed to browser)
- After adding, **redeploy** your project

---

## 🔧 Optional Environment Variables (with defaults)

These have default values but can be customized if needed:

### 3. **SMTP_HOST** (Optional)

**Purpose:** SMTP server hostname.

**Default Value:** `smtp.gmail.com`

**When to Change:**
- If using a different email provider (not Gmail)
- Examples:
  - Outlook: `smtp-mail.outlook.com`
  - Yahoo: `smtp.mail.yahoo.com`
  - Custom SMTP: Your provider's SMTP host

**Where to Set:**
- Vercel Dashboard → Environment Variables
- Add as: `SMTP_HOST`

---

### 4. **SMTP_PORT** (Optional)

**Purpose:** SMTP server port number.

**Default Value:** `587` (TLS)

**Common Values:**
- `587` - TLS (recommended)
- `465` - SSL
- `25` - Standard (not recommended)

**When to Change:**
- If your email provider uses a different port
- If using SSL instead of TLS (port 465)

**Where to Set:**
- Vercel Dashboard → Environment Variables
- Add as: `SMTP_PORT`

---

### 5. **SMTP_USER** (Optional)

**Purpose:** SMTP username/email address.

**Default Value:** `neominds90@gmail.com`

**When to Change:**
- If using a different Gmail account
- If using a different email provider

**Where to Set:**
- Vercel Dashboard → Environment Variables
- Add as: `SMTP_USER`

**Note:** 
- Must match the email account used to generate the App Password
- For Gmail, use full email address

---

### 6. **TO_EMAIL** (Optional)

**Purpose:** Email address where contact form submissions will be sent.

**Default Value:** `neominds90@gmail.com`

**When to Change:**
- If you want contact form emails sent to a different address
- Can be any email address (doesn't have to match SMTP_USER)

**Where to Set:**
- Vercel Dashboard → Environment Variables
- Add as: `TO_EMAIL`

---

## 📝 Quick Setup Checklist

### Minimum Required (Chatbot + Contact Form):
- [ ] `VITE_GROQ_API_KEY` - Get from [Groq Console](https://console.groq.com/)
- [ ] `SMTP_PASS` - Get Gmail App Password from [Google Account](https://myaccount.google.com/apppasswords)

### Optional (Customize Email Settings):
- [ ] `SMTP_HOST` - Default: `smtp.gmail.com`
- [ ] `SMTP_PORT` - Default: `587`
- [ ] `SMTP_USER` - Default: `neominds90@gmail.com`
- [ ] `TO_EMAIL` - Default: `neominds90@gmail.com`

---

## 🚀 How to Add Environment Variables in Vercel

### Step-by-Step:

1. **Go to Vercel Dashboard**
   - Visit: https://vercel.com/dashboard
   - Select your project

2. **Navigate to Settings**
   - Click on your project
   - Click **"Settings"** tab
   - Click **"Environment Variables"** in the left sidebar

3. **Add Variables**
   - Click **"Add New"** button
   - Enter **Key**: `VITE_GROQ_API_KEY`
   - Enter **Value**: Your Groq API key
   - Select **Environment**: 
     - ✅ Production
     - ✅ Preview
     - ✅ Development (optional)
   - Click **"Save"**

4. **Repeat for Each Variable**
   - Add `SMTP_PASS` (same process)
   - Add optional variables if needed

5. **Redeploy**
   - After adding variables, go to **"Deployments"** tab
   - Click **"Redeploy"** on the latest deployment
   - Or wait for next automatic deployment

---

## 🔍 Environment Variable Types

### Client-Side Variables (VITE_ prefix)
These are **exposed to the browser**:
- `VITE_GROQ_API_KEY` - Used in React components

### Server-Side Variables (No prefix)
These are **only available in API routes** (`api/` directory):
- `SMTP_PASS` - Used in `api/send-email.ts`
- `SMTP_HOST` - Used in `api/send-email.ts`
- `SMTP_PORT` - Used in `api/send-email.ts`
- `SMTP_USER` - Used in `api/send-email.ts`
- `TO_EMAIL` - Used in `api/send-email.ts`

---

## ✅ Verification

### After Adding Variables:

1. **Redeploy your project**
   - Vercel Dashboard → Deployments → Redeploy

2. **Test Chatbot:**
   - Open your website
   - Click chatbot icon
   - Ask a question
   - Should respond (if `VITE_GROQ_API_KEY` is set)

3. **Test Contact Form:**
   - Go to `/contact` page
   - Fill out and submit form
   - Check email inbox (if `SMTP_PASS` is set)

---

## 🆘 Troubleshooting

### Chatbot Not Working?

**Problem:** "Groq API key not found" error
- ✅ Verify `VITE_GROQ_API_KEY` is set in Vercel
- ✅ Check that variable name is exactly `VITE_GROQ_API_KEY`
- ✅ Redeploy after adding variable
- ✅ Verify API key is valid at [Groq Console](https://console.groq.com/)

### Contact Form Not Working?

**Problem:** "SMTP password not configured" error
- ✅ Verify `SMTP_PASS` is set in Vercel
- ✅ Ensure you're using **App Password** (not regular password)
- ✅ Check that 2-Step Verification is enabled on Gmail
- ✅ Redeploy after adding variable

**Problem:** "Authentication failed" error
- ✅ Verify App Password is correct (16 characters)
- ✅ Ensure `SMTP_USER` matches the Gmail account
- ✅ Check that App Password was generated for "Mail"

**Problem:** Email not received
- ✅ Check spam folder
- ✅ Verify `TO_EMAIL` is correct
- ✅ Check Vercel Function logs: Dashboard → Functions → Logs
- ✅ Verify SMTP settings are correct

---

## 📋 Complete Environment Variables List

### For Production Deployment:

```env
# Required - Chatbot
VITE_GROQ_API_KEY=gsk_your_groq_api_key_here

# Required - Contact Form
SMTP_PASS=your_gmail_app_password_here

# Optional - Email Configuration (with defaults)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=neominds90@gmail.com
TO_EMAIL=neominds90@gmail.com
```

---

## 🔐 Security Best Practices

1. **Never commit environment variables to Git**
   - They should only be in Vercel Dashboard
   - `.env` files are gitignored

2. **Use App Passwords for Gmail**
   - Never use your regular Gmail password
   - App Passwords are more secure

3. **Rotate API Keys Regularly**
   - Change Groq API key periodically
   - Regenerate Gmail App Password if compromised

4. **Limit Access**
   - Only add variables to Production environment if needed
   - Use Preview/Development for testing

---

## 📚 Additional Resources

- **Groq Console:** https://console.groq.com/
- **Gmail App Passwords:** https://myaccount.google.com/apppasswords
- **Vercel Environment Variables:** https://vercel.com/docs/environment-variables
- **Vercel Dashboard:** https://vercel.com/dashboard

---

## ✨ Quick Reference

| Variable | Required | Type | Default | Purpose |
|----------|----------|------|---------|---------|
| `VITE_GROQ_API_KEY` | ✅ Yes | Client | - | Chatbot functionality |
| `SMTP_PASS` | ✅ Yes | Server | - | Contact form emails |
| `SMTP_HOST` | ❌ No | Server | `smtp.gmail.com` | SMTP server |
| `SMTP_PORT` | ❌ No | Server | `587` | SMTP port |
| `SMTP_USER` | ❌ No | Server | `neominds90@gmail.com` | SMTP username |
| `TO_EMAIL` | ❌ No | Server | `neominds90@gmail.com` | Email recipient |

---

**Ready to deploy!** 🚀

Set the required variables and your website will be fully functional.

