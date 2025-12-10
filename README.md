# GitDash AI

GitDash AI is a career and performance analytics dashboard that leverages the power of the Gemini API to analyze your GitHub activity. It provides you with a comprehensive overview of your work, including private and organizational repositories, and generates a developer persona, a summary of your contributions, key strengths, and areas for improvement. This tool is designed to help you prepare for performance reviews, salary negotiations, or bonus requests.

![GitDash AI Screenshot](https://i.imgur.com/example.png) 

## Features

- **GitHub Data Analysis:** Fetches your GitHub user profile, pull requests, issues, and code reviews from the last year.
- **AI-Powered Insights:** Uses the Gemini API to generate a developer persona, a summary of your work, strengths, and areas for improvement.
- **Comprehensive Dashboard:** Displays key metrics, charts, and your most recently active projects in an easy-to-understand dashboard.
- **Private & Organizational Repositories:** Includes your activity from private and organizational repositories, giving you a complete picture of your work.
- **Secure:** Your GitHub personal access token is processed securely in your browser and is not stored on any server.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Charting:** Recharts
- **Icons:** Lucide React
- **APIs:**
  - Google Gemini API
  - GitHub API

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. **Clone the repo**
   ```sh
   git clone https://github.com/your_username/gitdash-ai.git
   ```
2. **Install NPM packages**
   ```sh
   npm install
   ```
3. **Set up your environment variables**

   Create a `.env` file in the root of the project and add your Google Gemini API key:

   ```
   VITE_GEMINI_API_KEY=your_gemini_api_key
   ```

   You will also need a GitHub Personal Access Token with the `repo` and `user` scopes. You will be prompted to enter this token in the application.

### Running the Application

To run the application in development mode, use the following command:

```sh
npm run dev
```

This will start the development server at `http://localhost:5173`.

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