# NeoMind - AI Training Institute Website 

A modern, responsive website for NeoMind AI Training Institute built with React, TypeScript, and Vite. This website showcases AI courses, services, certifications, and provides an interactive AI chatbot for user inquiries.

## Features

- 🎨 Modern UI with smooth animations and transitions
- 📱 Fully responsive design for all devices
- 🤖 AI-powered chatbot with smart navigation
- 🎓 Course catalog with detailed information
- 📜 Multiple pages: About, Services, Certifications, Partners, Blog, FAQ
- 🌙 Dark theme support
- ⚡ Fast performance with Vite
- 🎯 Smart navigation and scroll management

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **GSAP** - Advanced animations
- **Groq API** - AI chatbot backend
- **Spline** - 3D graphics

## Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn** or **bun**
- A **Groq API key** (get one from [Groq Console](https://console.groq.com/))

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd react-spline-demo-main
```

### 2. Create Environment File

Create a `.env` file in the root directory:

```bash
# Create .env file
touch .env
```

Add the following variable to your `.env` file:

```env
VITE_GROQ_API_KEY=your_groq_api_key_here
```

**Important:** Replace `your_groq_api_key_here` with your actual Groq API key.

### 3. Install Dependencies

```bash
npm install
```

### 4. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in your terminal).

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
react-spline-demo-main/
├── src/
│   ├── components/      # Reusable components
│   ├── pages/           # Page components
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility functions
│   └── main.tsx         # Entry point
├── public/              # Static assets
├── .env                 # Environment variables (not in git)
└── package.json         # Dependencies and scripts
```

## Pages

- `/` - Homepage
- `/courses` - Course catalog
- `/courses/:slug` - Course detail pages
- `/about` - About us
- `/services` - AI Solutions & Services
- `/custom-training` - Custom Training Programs
- `/certifications` - Certification Programs
- `/partners` - Industry Partnerships
- `/placements` - Placement Information
- `/contact` - Contact Us
- `/blog` - Blog
- `/faq` - Frequently Asked Questions

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GROQ_API_KEY` | Your Groq API key for the chatbot | Yes |

## Notes

- The `.env` file is gitignored for security. Never commit your API keys.
- Make sure to add your Groq API key before running the chatbot feature.
- The chatbot requires an active internet connection to work.

## License

This project is private and proprietary.

## Support

For issues or questions, please contact the development team.
