# 🇮🇳 CivicOS India

CivicOS India is a premium-grade, India-first civic-tech platform designed to feel like a ₹100 crore Digital Public Infrastructure (DPI) product. Inspired by the scale and reliability of UPI, Aadhaar, DigiLocker, and CoWIN, CivicOS India transforms the voter lifecycle into a seamless, accessible, and intelligent digital experience.

## ✨ Key Features

*   **ReadyCheck Bharat**: An intelligent voter readiness assessment that guides citizens through checking their EPIC/Voter ID status, confirming their polling booth, and setting up accessibility accommodations.
*   **Bharat Command Center**: A personalized dashboard that tracks voter readiness and provides actionable steps to go from confusion to confident voting in under 3 minutes.
*   **Candidate Lens (AI Summarized)**: Powered by Gemini, this tool provides a 30-second summary of local candidates, highlighting their education, declared assets, criminal records, and key issues.
*   **Booth Seva**: Intelligent directions to your exact polling booth, featuring real-time queue estimates, weather alerts, ETA, and accessibility info.
*   **Chunav Timeline**: A clear, actionable timeline of critical election events (Lok Sabha, Vidhan Sabha) with calendar integration.
*   **CiviBot**: A 24/7 AI-powered civic assistant ready to answer questions about VVPATs, EPIC cards, and polling procedures.
*   **Multilingual Support**: Supports 12 Indian languages out of the box, ensuring accessibility for a diverse population.

## 🛠 Technology Stack

*   **Framework**: Next.js 16 / React 19 (App Router)
*   **Styling**: Tailwind CSS, Framer Motion for premium micro-animations
*   **Architecture**: Fallback Engine Design (gracefully falls back to mock data if live APIs fail—perfect for hackathons)
*   **APIs Supported (via Fallback)**: Google Gemini (AI Summaries), Google Maps / Directions API, Google Calendar API, Google Translate API.

## 🚀 Getting Started

1.  Clone the repository and install dependencies:
    ```bash
    npm install
    ```
2.  Set up environment variables by copying the example file:
    ```bash
    cp .env.example .env.local
    ```
    *Add your `GEMINI_API_KEY`, `GOOGLE_MAPS_API_KEY`, etc. if available. If not, the application will seamlessly use its built-in fallback mock data.*
3.  Run the development server:
    ```bash
    npm run dev
    ```
4.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 💡 Design Philosophy

Built with the "Digital India" ethos, the design relies on:
*   **Saffron, India Green, and Deep Navy** color palette.
*   **Glassmorphism and dynamic micro-animations** for a premium feel.
*   **Data Freshness Indicators** (Live/Estimated/Offline badges) to maintain high user trust.
*   **Mobile-First & Highly Accessible UI**.

---
*Built for the Google Antigravity Hackathon.*
