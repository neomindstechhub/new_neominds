# Groq API Setup Guide

This guide will help you set up the Groq API for the chatbot integration.

## ✅ What's Already Set Up

- ✅ Chatbot component with Groq API integration
- ✅ Streaming responses for real-time chat experience
- ✅ Follow-up suggestions generation
- ✅ Smart navigation based on user queries
- ✅ System prompt with neominds context

## 📋 Step 1: Get Your Groq API Key

1. **Sign up for Groq:**
   - Go to [Groq Console](https://console.groq.com/)
   - Create a free account (no credit card required for free tier)

2. **Generate API Key:**
   - Once logged in, navigate to **API Keys** section
   - Click **Create API Key**
   - Give it a name (e.g., "neominds-website")
   - **Copy the API key immediately** - you won't be able to see it again!

## ⚙️ Step 2: Configure Environment Variable

### For Local Development:

1. **Create `.env` file** in the root directory:
   ```bash
   # Copy the example file
   cp .env.example .env
   ```

2. **Add your Groq API key:**
   ```env
   VITE_GROQ_API_KEY=your_actual_api_key_here
   ```

3. **Restart your development server:**
   ```bash
   npm run dev
   ```

### For Vercel Deployment:

1. Go to your Vercel project dashboard
2. Click **Settings** → **Environment Variables**
3. Add a new variable:
   - **Key:** `VITE_GROQ_API_KEY`
   - **Value:** Your Groq API key
   - **Environment:** Production, Preview, Development (select all)
4. **Redeploy** your application

## 🤖 Current Configuration

The chatbot is configured with:
- **Model:** `llama-3.3-70b-versatile` (fast and versatile)
- **Temperature:** 0.7 (balanced creativity)
- **Max Tokens:** 500 (concise responses)
- **Streaming:** Enabled (real-time responses)

## 🔄 Alternative Groq Models

You can change the model in `src/components/Chatbot.tsx` if needed:

- `llama-3.3-70b-versatile` - **Recommended** (fast, versatile)
- `llama-3.1-70b-versatile` - Alternative option
- `llama-3.1-8b-instant` - Faster, smaller model
- `mixtral-8x7b-32768` - Good for longer contexts

## 📝 Testing

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Open the website and click the chatbot icon (bottom right)

3. Try asking:
   - "What courses do you offer?"
   - "Tell me about placements"
   - "What makes neominds different?"

4. Verify that:
   - ✅ Responses stream in real-time
   - ✅ Follow-up suggestions appear
   - ✅ Navigation works when relevant

## 🚨 Troubleshooting

### Error: "Groq API key not found"
- Make sure `.env` file exists in the root directory
- Verify the variable name is exactly `VITE_GROQ_API_KEY`
- Restart your dev server after adding the key

### Error: "API error: 401 Unauthorized"
- Check that your API key is correct
- Verify the key hasn't expired or been revoked
- Regenerate a new key if needed

### Error: "API error: 429 Too Many Requests"
- You've hit the rate limit
- Groq free tier has rate limits
- Wait a few minutes and try again
- Consider upgrading to a paid plan for higher limits

### Responses are slow
- The model might be under heavy load
- Try switching to `llama-3.1-8b-instant` for faster responses
- Check Groq's status page for any outages

## 💰 Pricing

Groq offers a generous free tier:
- **Free Tier:** Limited requests per minute
- **Paid Plans:** Higher rate limits and priority access
- Check [Groq Pricing](https://console.groq.com/docs/pricing) for current rates

## 🔒 Security Notes

- ⚠️ **Never commit your `.env` file to Git**
- ✅ The `.env` file is already in `.gitignore`
- ✅ Only use `VITE_GROQ_API_KEY` (Vite prefix) for client-side access
- ✅ For server-side API calls, use a different approach (serverless functions)

## 📚 Resources

- [Groq Console](https://console.groq.com/)
- [Groq API Documentation](https://console.groq.com/docs)
- [Groq Models List](https://console.groq.com/docs/models)

