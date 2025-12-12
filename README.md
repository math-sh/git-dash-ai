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

### 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your_username/gitdash-ai.git
   cd gitdash-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.local.example .env
   ```
   
   Edit `.env` and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3001
   ```

### 🖥️ Development (Localhost)

The project runs in **two modes**: frontend (Vite) and backend (Express server).

#### Option 1: Run Everything Together (Recommended)
```bash
npm run dev:full
```🏗️ Architecture

### Development Mode (Localhost)
```
Browser (localhost:3000)
    ↓ POST /api/analyze
Vite Dev Server (proxy)
    ↓ redirect to
Express Server (localhost:3001)
    ↓ calls
Google Gemini API
    ↓ returns AI analysis
```

### Production Mode (Vercel)
```
Browser (your-app.vercel.app)
    ↓ POST /api/analyze
Vercel Edge Network
    ↓ invokes
Serverless Function (/api/analyze.ts)
    ↓ calls
Google Gemini API
    ↓ returns AI analysis
```

## 📁 Project Structure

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

## 🔒 Security

### API Key Protection

**Before (Insecure):**
```
Frontend → Gemini API (key exposed in browser headers ❌)
```

**Now (Secure):**
```
Frontend → Backend API → Gemini API (key protected ✅)
```

- **Localhost:** API key in `.env` file (gitignored)
- **Vercel:** API key in Environment Variables (server-side)
- **Never exposed to browser:** Keys stay secure in backend

### GitHub Token

- Processed **client-side only**
- Used to fetch your GitHub data
- **Never sent to any server** (except GitHub API)
- Not stored anywhere

## 📚 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start frontend only (port 3000) |
| `npm run dev:server` | Start backend API only (port 3001) |
| `npm run dev:full` | Start both frontend + backend |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## 🐛 Troubleshooting

### Error: "ECONNREFUSED" or "fetch failed"
**Problem:** Backend server is not running  
**Solution:** Run `npm run dev:full` instead of just `npm run dev`

### Error: "GEMINI_API_KEY not configured"
**Problem:** Environment variable not set  
**Solution:** Create `.env` file and add your API key

### Error: "Cannot find module 'express'"
**Problem:** Dependencies not installed  
**Solution:** Run `npm install`

### GitHub data is incomplete
**Problem:** Token doesn't have required scopes or SSO  
**Solution:** Generate new token with `repo` + `user` scopes, enable SSO if needed

For more help, see **[DEV-GUIDE.md](DEV-GUIDE.md)**.

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 🙏 Acknowledgments

- [Google Gemini AI](https://ai.google.dev/) - AI-powered analysis
- [GitHub API](https://docs.github.com/en/rest) - Data source
- [Vercel](https://vercel.com) - Hosting and serverless functions
- [Recharts](https://recharts.org/) - Beautiful charts
- [Lucide Icons](https://lucide.dev/) - Icon system
```bash
npm run dev:server
```

#### Option 3: Using Vercel CLI (Simulates Production)
```bash
npm install -g vercel
vercel dev
```

### 📝 How to Use

1. Open `http://localhost:3000` in your browser
2. Enter your **GitHub Personal Access Token**:
   - Generate at [GitHub Settings → Tokens](https://github.com/settings/tokens)
   - Required scopes: `repo` and `user`
   - **For workplace data:** Enable SSO on your token
3. Click "Analyze Work & Personal Data"
4. Wait for AI analysis (~10-20 seconds)
5. View your performance dashboard!

### ☁️ Deploy to Vercel

#### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your_username/gitdash-ai)

#### Manual Deploy

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your Git repository

3. **Configure Environment Variables**
   - Add `GEMINI_API_KEY` in Vercel dashboard
   - Set for: Production, Preview, Development

4. **Deploy!**
   - Vercel will auto-detect Vite and deploy
   - Visit your live URL

For detailed deployment instructions, see **[DEPLOY.md](DEPLOY.md)**.

## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.