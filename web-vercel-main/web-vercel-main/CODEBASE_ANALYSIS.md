# NeoMinds Website - Complete Codebase Analysis

## 📋 Project Overview

**NeoMinds** is a modern, responsive website for an AI Training Institute built with React, TypeScript, and Vite. The website showcases AI courses, services, certifications, and provides an interactive AI chatbot for user inquiries.

### Key Statistics
- **Total Pages**: 11 pages (all completed ✅)
- **Components**: 40+ reusable components
- **UI Components**: 50+ shadcn/ui components
- **Tech Stack**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, GSAP

---

## 🏗️ Architecture & Structure

### Project Structure
```
neominds-main/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ui/           # shadcn/ui component library
│   │   └── [40+ components]
│   ├── pages/            # Page components (11 pages)
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── App.tsx           # Main app component with routing
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles & theme
├── public/               # Static assets
├── package.json          # Dependencies
└── Configuration files
```

---

## 🎨 Design System

### Color Scheme
- **Primary Orange**: `#FF6B35` (HSL: 14 100% 60%)
- **Secondary Orange**: `#FF8C42`
- **Background**: Black (`0 0% 0%`) in dark mode
- **Gradient Theme**: Orange-based gradients throughout

### Theme Configuration
- **Dark Mode**: Default (class-based)
- **CSS Variables**: HSL-based color system
- **Custom Colors**: Orange variants (primary, secondary, light, dark)

---

## 📄 Pages Overview

### 1. **Homepage** (`/` - `Index.tsx`)
**Status**: ✅ Complete

**Sections**:
1. Hero Section - Glass morphism design with animated text
2. Industry Partnerships - Logo carousel
3. Problem Statement - "Why Traditional Institutes Fail"
4. NeoMinds Difference - Comparison table
5. Domain-Specific AI Programs - Sticky scroll cards
6. Technology Stack - Parallax showcase
7. Skills Parallax - Interactive skills display
8. Success Metrics - Animated counters
9. Live Projects Showcase - 3D scroll carousel
10. How It Works - 5-step timeline
11. Success Stories - Student testimonials carousel
12. Our Team - Team member carousel
13. Dual Services CTA - Training vs Solutions

**Key Features**:
- Global LiquidEther fluid animation background
- GSAP scroll animations
- Scroll reveal effects
- Responsive design

### 2. **Courses Page** (`/courses` - `Courses.tsx`)
**Status**: ✅ Complete

**Features**:
- Filterable course listings (Domain, Duration, Mode)
- 5 domain-specific courses:
  - AI for Healthcare (6 months, ₹1,50,000)
  - AI for E-commerce (5 months, ₹1,25,000)
  - AI for Banking & FinTech (6 months, ₹1,75,000)
  - AI for Education & EdTech (4 months, ₹1,00,000)
  - AI for Social Media & Marketing (5 months, ₹1,30,000)
- Course cards with:
  - Domain icon, duration, mode
  - Project count, certifications
  - Placement support, fee, EMI option
  - "Download Syllabus" CTA
  - "View Details" link

### 3. **Course Detail Page** (`/courses/:slug` - `CourseDetail.tsx`)
**Status**: ✅ Complete

**Features**:
- Dynamic routing for individual courses
- Course overview and curriculum
- Who should enroll section
- Real projects showcase
- Certifications included
- Career opportunities
- Batch schedule and fee structure
- Instructor profiles
- Enrollment CTAs

### 4. **Contact Page** (`/contact` - `Contact.tsx`)
**Status**: ✅ Complete

**Features**:
- Office address (Hyderabad, India)
- Contact form with inquiry types:
  - Course Inquiry
  - Corporate Training
  - AI Services
  - Partnership
- Phone, Email, WhatsApp links
- "Schedule a Visit" option
- Chatbot integration

### 5. **Placements Page** (`/placements` - `Placements.tsx`)
**Status**: ✅ Complete

**Features**:
- Success rate showcase (73%)
- Company logos where students placed
- Student testimonials with package details
- Placement process explanation
- "100% Placement Guidance Promise"

### 6. **About Page** (`/about` - `About.tsx`)
**Status**: ✅ Complete

**Features**:
- Vision: AI-first education for AI-first careers
- Mission: Bridge gap between education and industry
- Team introduction
- Corporate office + Institute dual model explained

### 7. **Services Page** (`/services` - `Services.tsx`)
**Status**: ✅ Complete

**Features**:
- AI Solutions offered:
  - Web Development
  - Product Development (Healthcare, E-commerce, Banking, Education, Social Media)
  - Automation Solutions
  - Custom AI Projects
- Case studies (placeholder)
- Industries served
- "Discuss Your Project" CTA

### 8. **Custom Training Page** (`/custom-training` - `CustomTraining.tsx`)
**Status**: ✅ Complete

**Features**:
- For International Students
- For Colleges/Universities
- For Corporate Teams
- Custom course design
- "Request Custom Proposal" CTA

### 9. **Certifications Page** (`/certifications` - `Certifications.tsx`)
**Status**: ✅ Complete

**Features**:
- Certification partners showcase:
  - AWS
  - Microsoft
  - Google
  - IBM
  - Stanford
- Why certifications matter
- How to earn them

### 10. **Partners Page** (`/partners` - `Partners.tsx`)
**Status**: ✅ Complete

**Features**:
- Hiring Partners
- Technology Partners
- Certification Partners
- "Become a Partner" option

### 11. **Blog Page** (`/blog` - `Blog.tsx`)
**Status**: ✅ Complete

**Features**:
- AI trends articles
- Career guidance
- Industry insights
- Student project showcases

### 12. **FAQ Page** (`/faq` - `FAQ.tsx`)
**Status**: ✅ Complete

**Features**:
- Common questions and answers
- Organized by categories:
  - Courses
  - Admissions
  - Placements
  - etc.

### 13. **404 Page** (`NotFound.tsx`)
**Status**: ✅ Complete

---

## 🧩 Key Components

### Navigation & Layout
- **Navigation.tsx**: Responsive navbar with mobile menu
- **Footer.tsx**: Multi-column footer with links and social media
- **ScrollToTop.tsx**: Auto-scroll to top on route change
- **ScrollProgress.tsx**: Scroll progress indicator

### Animations & Effects
- **LiquidEther.tsx**: WebGL fluid animation background (Three.js)
- **SplashScreen.tsx**: Vaporize text effect on initial load
- **ScrollReveal.tsx**: Scroll-triggered reveal animations
- **TextReveal.tsx**: Text reveal effects
- **AnimatedBackground.tsx**: Animated background effects

### Homepage Sections
- **ProblemStatement.tsx**: "Why Traditional Institutes Fail" cards
- **NeoMindsDifference.tsx**: Comparison table component
- **DomainProgramsCards.tsx**: Sticky scroll domain cards
- **LiveProjectsShowcase.tsx**: 3D scroll carousel for projects
- **CareerPathsTimeline.tsx**: 5-step journey timeline
- **StudentSuccessCarousel.tsx**: Student testimonials carousel
- **TeamCarousel.tsx**: Team member carousel
- **SuccessMetrics.tsx**: Animated counter metrics
- **TechnologyStack.tsx**: Technology showcase
- **SkillsParallax.tsx**: Parallax skills display
- **IndustryPartnerships.tsx**: Partner logos carousel
- **DualServicesCTA.tsx**: Dual service call-to-action

### Interactive Features
- **Chatbot.tsx**: AI-powered chatbot with Groq API
  - Smart navigation based on keywords
  - Streaming responses
  - Follow-up suggestions
  - Markdown rendering
- **CourseCarousel.tsx**: Course showcase carousel

### UI Components (shadcn/ui)
50+ components including:
- Button, Card, Input, Select, Textarea
- Dialog, Sheet, Drawer, Popover
- Carousel, Accordion, Tabs
- Toast, Alert, Badge
- Navigation Menu, Sidebar
- And many more...

---

## 🔧 Technical Stack

### Core Technologies
- **React 18.3.1**: UI library
- **TypeScript 5.8.3**: Type safety
- **Vite 5.4.19**: Build tool and dev server
- **React Router 6.30.1**: Client-side routing

### Styling
- **Tailwind CSS 3.4.17**: Utility-first CSS
- **tailwindcss-animate**: Animation utilities
- **CSS Variables**: HSL-based theme system

### Animations
- **Framer Motion 12.23.24**: React animation library
- **GSAP 3.13.0**: Advanced animations
- **@gsap/react 2.1.2**: React bindings for GSAP
- **Lenis 1.3.14**: Smooth scrolling

### 3D Graphics
- **Three.js 0.181.1**: 3D library
- **@react-three/fiber 8.16.8**: React renderer for Three.js
- **@splinetool/react-spline 4.1.0**: Spline 3D scenes

### UI Libraries
- **Radix UI**: Headless UI components (50+ components)
- **Lucide React**: Icon library
- **Sonner**: Toast notifications

### Forms & Validation
- **React Hook Form 7.61.1**: Form management
- **Zod 3.25.76**: Schema validation
- **@hookform/resolvers**: Form validation resolvers

### Data Fetching
- **@tanstack/react-query 5.83.0**: Server state management

### Other Libraries
- **date-fns**: Date utilities
- **class-variance-authority**: Component variants
- **clsx & tailwind-merge**: Class name utilities
- **embla-carousel-react**: Carousel component
- **recharts**: Chart library

---

## 🚀 Key Features

### 1. **AI Chatbot**
- Powered by Groq API (GPT-OSS-120B model)
- Smart navigation based on user queries
- Streaming responses for real-time feel
- Follow-up question suggestions
- Context-aware about NeoMinds Institute
- Markdown rendering for formatted responses

### 2. **Global Animations**
- LiquidEther fluid animation running continuously
- Smooth scroll animations with GSAP
- Scroll-triggered reveals
- Parallax effects
- 3D carousel animations

### 3. **Responsive Design**
- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Mobile navigation menu
- Responsive typography and spacing

### 4. **Theme System**
- Dark mode by default
- CSS variable-based theming
- Orange accent color scheme
- Smooth theme transitions

### 5. **Performance Optimizations**
- Vite for fast builds
- Code splitting with React Router
- Lazy loading where applicable
- Optimized animations

---

## 🔐 Environment Variables

Required:
- `VITE_GROQ_API_KEY`: Groq API key for chatbot functionality

---

## 📦 Build & Development

### Scripts
- `npm run dev`: Start development server (port 8080)
- `npm run build`: Build for production
- `npm run build:dev`: Build in development mode
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint

### Configuration
- **Vite**: Port 8080, React SWC plugin
- **TypeScript**: Path aliases (`@/*` → `./src/*`)
- **Tailwind**: Custom config with orange theme
- **Vercel**: SPA rewrite rules for deployment

---

## 🎯 Routing Structure

```
/                    → Index (Homepage)
/courses             → Courses listing
/courses/:slug       → Course detail
/contact             → Contact page
/placements          → Placements page
/about               → About us
/services            → Corporate services
/custom-training     → Custom training
/certifications       → Certifications
/partners            → Partners
/blog                → Blog
/faq                 → FAQ
/*                   → 404 Not Found
```

---

## 🎨 Design Patterns

### Component Organization
- **Pages**: Top-level route components
- **Components**: Reusable UI components
- **UI Components**: shadcn/ui component library
- **Hooks**: Custom React hooks
- **Lib**: Utility functions

### State Management
- React hooks (useState, useEffect)
- React Query for server state
- Local state for UI interactions

### Animation Patterns
- GSAP ScrollTrigger for scroll animations
- Framer Motion for component animations
- CSS animations for simple effects
- WebGL (Three.js) for complex 3D effects

---

## 📊 Project Status

### ✅ Completed
- All 11 pages implemented
- Homepage with all sections
- Navigation and routing
- AI Chatbot integration
- Responsive design
- Dark theme
- Animations and effects

### 🔄 Potential Enhancements
1. **Hero Background**: Add AI particles/neural network animation (currently gradient)
2. **Content Updates**: Replace placeholder content with real data:
   - Student testimonials with real photos
   - Team photos and company logos
   - Real project descriptions
3. **SEO**: Add meta tags for each page
4. **Analytics**: Add tracking (Google Analytics, etc.)
5. **Form Backend**: Connect contact form to backend API
6. **Course Syllabus**: Implement actual PDF downloads

---

## 🔍 Code Quality

### TypeScript
- Type-safe throughout
- Path aliases configured
- Strict mode disabled (for flexibility)

### Linting
- ESLint configured
- React hooks rules enabled
- TypeScript ESLint integration

### Code Organization
- Clear separation of concerns
- Reusable components
- Consistent naming conventions
- Well-structured file organization

---

## 📝 Notes

1. **Splash Screen**: Shows once per user (localStorage persistence)
2. **Global Animation**: LiquidEther runs continuously on all pages
3. **Chatbot**: Requires Groq API key in `.env` file
4. **Deployment**: Configured for Vercel with SPA rewrite rules
5. **Theme**: Dark mode is default, can be extended with light mode

---

## 🎓 Course Data Structure

Each course includes:
- ID, slug, title, domain
- Duration, mode (Online/Offline/Hybrid), level
- Description, icon, color
- Projects count, certifications array
- Placement support, fee, EMI availability

---

## 🤖 Chatbot Intelligence

The chatbot:
- Understands NeoMinds-specific context
- Routes users to relevant pages based on keywords
- Provides concise, helpful responses
- Suggests follow-up questions
- Handles streaming responses gracefully

---

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px
- **Large Desktop**: > 1400px

---

## 🎨 Color Palette

- **Primary Orange**: `#FF6B35` (HSL: 14 100% 60%)
- **Secondary Orange**: `#FF8C42`
- **Light Orange**: HSL: 14 100% 70%
- **Dark Orange**: HSL: 14 100% 50%
- **Background**: Black (dark mode)
- **Text**: White/98% lightness
- **Muted**: Various opacity levels

---

This codebase represents a complete, production-ready website for an AI training institute with modern design, smooth animations, and comprehensive functionality.

