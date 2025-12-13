# GitDash AI

GitDash AI is a career and performance analytics dashboard that leverages the power of the **Gemini AI** to analyze your GitHub activity. It provides you with a comprehensive overview of your work, including private and organizational repositories, and generates a developer persona, a summary of your contributions, key strengths, and areas for improvement. This tool is designed to help you prepare for **performance reviews, salary negotiations, or bonus requests**.

![GitDash AI Screenshot](https://i.imgur.com/example.png) 

## ✨ Features

- **🔍 GitHub Data Analysis:** Fetches your GitHub user profile, pull requests, issues, and code reviews from the last year
- **🤖 AI-Powered Insights:** Uses Gemini 2.5 Flash to generate a developer persona, a summary of your work, strengths, and areas for improvement
- **📊 Comprehensive Dashboard:** Displays key metrics, charts, and your most recently active projects in an easy-to-understand dashboard
- **🏢 Private & Organizational Repositories:** Includes your activity from private and organizational repositories, giving you a complete picture of your work
- **🔒 Secure API:** Gemini API key is protected in serverless functions (never exposed to the browser)
- **⚡ Fast & Modern:** Built with React 19, TypeScript, and Vite

## 🛠️ Tech Stack

### Frontend
- **React 19.2** - UI framework
- **TypeScript 5.8** - Type safety
- **Vite 6.2** - Build tool and dev server
- **Tailwind CSS** - Styling (via CDN)
- **Recharts** - Data visualization
- **Lucide React** - Icon system

### Backend
- **Express** - Local development server
- **Vercel Serverless Functions** - Production API
- **Google Gemini AI (2.5 Flash)** - AI analysis
- **GitHub REST API v3** - Data fetching

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** or **yarn**
- **Google Gemini API Key** - [Get it here](https://ai.google.dev/)



```
gitdash-ai/
├── api/
│   └── analyze.ts              # Vercel Serverless Function (production)
├── components/
│   └── Dashboard.tsx           # Main dashboard UI
├── services/
│   ├── githubService.ts        # GitHub API integration
│   └── geminiService.ts        # Calls backend API
├── server.ts                   # Express server (local development)
├── App.tsx                     # Main app component
├── types.ts                    # TypeScript definitions
├── vite.config.ts              # Vite config with proxy
├── vercel.json                 # Vercel deployment config
├── .env.local.example          # Environment variables template
├── DEPLOY.md                   # Deployment guide
└── DEV-GUIDE.md                # Development guide
```

