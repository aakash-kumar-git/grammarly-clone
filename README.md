# Grammarly AI Clone

A premium, modern AI-powered writing assistant and proofreader built with **React**, **Vite**, **Tailwind CSS**, and **Google Gemini API** (via Gemini 2.5 Flash).

![Demo Mockup](https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80)

## Features

- ✍️ **Large Interactive Text Editor**: A spacious distraction-free text editor with real-time stats.
- 🔍 **Live Grammar & Spelling Correction**: Highlights and lists issues categorized by Spelling, Grammar, Punctuation, and Clarity.
- ⚡ **Interactive Suggestions Panel**: Clicking "Accept Correction" instantly updates the text.
- 🚀 **AI-Powered Rewriting Styles**:
  - **Professional**: Polishes text for formal workplace communications.
  - **Casual**: Makes tone warm and friendly.
  - **Shorten**: Condenses text to get straight to the point.
  - **Expand**: Adds detail, vocabulary depth, and expressiveness.
  - **Improve Clarity**: Simplifies phrasing.
  - **Fix Punctuation**: Corrects mechanics without changing phrasing.
- 📋 **One-Click Clipboard Copying**: Quick action to copy the finalized text with success indicators.
- 🌓 **Dark Mode**: Eye-friendly curated theme transitions.
- 📱 **Mobile Responsive Design**: Clean grid layout that collapses smoothly on small devices.
- 🔑 **Interactive API Key Configuration**: Instantly configure your Gemini API Key in the UI or locally in a `.env` file.

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- Google Gemini API Key (get it for free from [Google AI Studio](https://aistudio.google.com/))

### Installation

1. Clone the repository or open the project folder.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory (or copy from `.env.example`):
   ```env
   VITE_GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```
   *Note: If the key is not provided in the environment, the application will prompt you to securely paste it directly into the web application, storing it in `localStorage`.*

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

## Folder Structure

```
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ApiKeyModal.jsx      # Settings dialog for API keys
│   │   ├── Navbar.jsx           # Dark mode and status header
│   │   ├── RewriteModal.jsx     # Side-by-side tone adjustments viewer
│   │   └── SuggestionCard.jsx   # Individual cards for spelling/grammar rules
│   ├── services/
│   │   └── gemini.js            # Proofreading & Rewrite interface with Gemini API
│   ├── App.css
│   ├── App.jsx                  # Main interface structure and state controller
│   ├── index.css                # Custom scrollbars, waves and Tailwind v4 core imports
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Technologies Used

- **React 19**
- **Vite 8**
- **Tailwind CSS v4**
- **Lucide React** (icons)
- **Google Gen AI SDK**
