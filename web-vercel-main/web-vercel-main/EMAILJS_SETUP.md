# EmailJS Setup Guide

This guide will help you connect the contact form to your email account using EmailJS.

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (200 emails/month free)
3. Verify your email address

## Step 2: Add Email Service

1. Go to **Email Services** in your EmailJS dashboard
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions
5. **Copy your Service ID** (e.g., `service_xxxxxxx`)

## Step 3: Create Email Template

1. Go to **Email Templates** in your EmailJS dashboard
2. Click **Create New Template**
3. Use this template structure:

**Template Name:** Contact Form

**Subject:** New Contact Form Inquiry from {{from_name}}

**Content:**
```
Hello,

You have received a new inquiry from your website:

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Inquiry Type: {{inquiry_type}}

Message:
{{message}}

---
This email was sent from your neominds website contact form.
```

4. **Copy your Template ID** (e.g., `template_xxxxxxx`)

## Step 4: Get Public Key

1. Go to **Account** → **General** in your EmailJS dashboard
2. Find **Public Key**
3. **Copy your Public Key** (e.g., `xxxxxxxxxxxxx`)

## Step 5: Update Contact Form

1. Open `src/pages/Contact.tsx`
2. Find these lines (around line 25-27):
```typescript
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
```

3. Replace with your actual values:
```typescript
const EMAILJS_SERVICE_ID = "service_xxxxxxx"; // Your Service ID
const EMAILJS_TEMPLATE_ID = "template_xxxxxxx"; // Your Template ID
const EMAILJS_PUBLIC_KEY = "xxxxxxxxxxxxx"; // Your Public Key
```

## Step 6: Test the Form

1. Start your development server: `npm run dev`
2. Go to the Contact page
3. Fill out and submit the form
4. Check your email inbox (neominds90@gmail.com)

## Important Notes

- The free plan allows 200 emails per month
- For production, consider upgrading if you expect more traffic
- Make sure your email service is properly connected in EmailJS
- Test the form before deploying to production

## Troubleshooting

- **Emails not sending?** Check your EmailJS dashboard for error logs
- **Service not connected?** Re-authenticate your email service in EmailJS
- **Template not found?** Double-check your Template ID
- **Rate limit?** You've exceeded the free tier limit (200/month)

## Alternative: Environment Variables (Recommended for Production)

For better security, you can use environment variables:

1. Create `.env` file in the root:
```
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxx
```

2. Update Contact.tsx:
```typescript
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
```

3. Add `.env` to `.gitignore` to keep your keys secure

