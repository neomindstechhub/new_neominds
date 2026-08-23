import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';

export default async function handler(
  request: VercelRequest,
  response: VercelResponse,
) {
  // Enable CORS
  response.setHeader('Access-Control-Allow-Credentials', 'true');
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  response.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  // Handle preflight requests
  if (request.method === 'OPTIONS') {
    return response.status(200).end();
  }

  // Only allow POST requests
  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, phone, inquiryType, message } = request.body;

    // Validate required fields
    if (!name || !email || !phone || !inquiryType || !message) {
      return response.status(400).json({ error: 'All fields are required' });
    }

    // Get SMTP credentials from environment variables
    // Default to Gmail SMTP settings (can be overridden via env vars)
    const SMTP_HOST = process.env.SMTP_HOST || 'smtp.gmail.com';
    const SMTP_PORT = parseInt(process.env.SMTP_PORT || '587');
    const SMTP_USER = process.env.SMTP_USER || 'neomindstechhub@gmail.com';
    const SMTP_PASS = process.env.SMTP_PASS; // Must be set via environment variable
    const TO_EMAIL = process.env.TO_EMAIL || 'neomindstechhub@gmail.com';

    if (!SMTP_PASS) {
      console.error('SMTP_PASS environment variable is not set');
      return response.status(500).json({ 
        error: 'SMTP password not configured. Please set SMTP_PASS environment variable in Vercel.',
        hint: 'Go to Vercel Dashboard → Settings → Environment Variables → Add SMTP_PASS'
      });
    }

    // Create transporter with Gmail SMTP settings
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465, // true for 465 (SSL), false for 587 (TLS)
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
      tls: {
        // Do not fail on invalid certificates
        rejectUnauthorized: false
      }
    });

    // Format inquiry type for display
    const inquiryTypeLabels: { [key: string]: string } = {
      'course': 'Course Inquiry',
      'corporate-training': 'Corporate Training',
      'ai-services': 'AI Services',
      'partnership': 'Partnership',
      'other': 'Other'
    };

    const inquiryLabel = inquiryTypeLabels[inquiryType] || inquiryType;

    // Email content with professional HTML formatting
    const mailOptions = {
      from: `"${name}" <${SMTP_USER}>`,
      to: TO_EMAIL,
      replyTo: email,
      subject: `New Contact Form Inquiry: ${inquiryLabel} - ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">New Contact Form Inquiry</h1>
          </div>
          
          <div style="background: #f9f9f9; padding: 30px; border: 1px solid #e0e0e0; border-top: none;">
            <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h2 style="color: #FF6B35; margin-top: 0; border-bottom: 2px solid #FF6B35; padding-bottom: 10px;">Contact Information</h2>
              <p style="margin: 10px 0;"><strong>Name:</strong> ${name}</p>
              <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #FF6B35; text-decoration: none;">${email}</a></p>
              <p style="margin: 10px 0;"><strong>Phone:</strong> <a href="tel:${phone}" style="color: #FF6B35; text-decoration: none;">${phone}</a></p>
              <p style="margin: 10px 0;"><strong>Inquiry Type:</strong> <span style="background: #FF6B35; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold;">${inquiryLabel}</span></p>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #FF6B35; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h3 style="color: #333; margin-top: 0;">Message:</h3>
              <p style="color: #666; line-height: 1.8; white-space: pre-wrap; background: #fafafa; padding: 15px; border-radius: 5px;">${message.replace(/\n/g, '<br>')}</p>
            </div>
          </div>
          
          <div style="background: #333; color: #999; padding: 15px; text-align: center; border-radius: 0 0 10px 10px; font-size: 12px;">
            <p style="margin: 0;">This email was sent from the neominds website contact form.</p>
            <p style="margin: 5px 0 0 0;">You can reply directly to this email to respond to ${name}.</p>
          </div>
        </body>
        </html>
      `,
      text: `
New Contact Form Inquiry

Contact Information:
Name: ${name}
Email: ${email}
Phone: ${phone}
Inquiry Type: ${inquiryLabel}

Message:
${message}

---
This email was sent from the neominds website contact form.
You can reply directly to this email to respond to ${name}.
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return response.status(200).json({ 
      success: true, 
      message: 'Email sent successfully' 
    });
  } catch (error: any) {
    console.error('Email sending error:', error);
    console.error('Error code:', error.code);
    console.error('Error message:', error.message);
    
    // More detailed error messages
    let errorMessage = 'Failed to send email';
    let hint = '';
    
    if (error.code === 'EAUTH') {
      errorMessage = 'Authentication failed. Please check your SMTP credentials.';
      hint = 'Make sure you\'re using a Gmail App Password (not your regular password). Get one at: https://myaccount.google.com/apppasswords';
    } else if (error.code === 'ECONNECTION') {
      errorMessage = 'Connection failed. Please check your SMTP server settings.';
      hint = 'Verify SMTP_HOST and SMTP_PORT are correct. For Gmail: smtp.gmail.com:587';
    } else if (error.code === 'ETIMEDOUT') {
      errorMessage = 'Connection timeout. Please check your network or SMTP settings.';
    } else if (error.message) {
      errorMessage = error.message;
    }

    return response.status(500).json({ 
      error: errorMessage,
      hint: hint,
      code: error.code,
      details: process.env.NODE_ENV === 'development' || process.env.VERCEL_ENV === 'development' ? error.message : undefined
    });
  }
}

