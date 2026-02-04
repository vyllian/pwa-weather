# SkyCast - PWA Weather Application


## Description

SkyCast is a high-performance, Progressive Web App designed to provide real-time weather updates. Built with React and TypeScript, the app features dynamic backgrounds that change based on local weather conditions.

This project was developed to master advanced React patterns, including custom hooks for complex state orchestration, PWA capabilities for offline-first experiences, and seamless integration with third-party APIs (OpenWeather, Unsplash).

## Features
- Automatic Geolocation: Instantly detects local weather upon entry.
- Dynamic Environments: Automatically fetches high-quality Unsplash backgrounds matching current weather descriptions.
- Interactive Data Viz: Temperature trends visualized using D3.js for a smooth, insightful user experience.
- Search History: Persistent session-based history to quickly switch between previously searched cities. 
- PWA Ready: Installable on mobile and desktop with offline support and data caching.

## Stack
### Frontend:
- React (Vite)
- TypeScript
- Tailwind CSS
- D3.js (for weather plots)
### APIs & Services:
- OpenWeatherMap API: Core weather and geocoding data.
- Unsplash API: Contextual background imagery.
- Browser Geolocation API: User positioning.

## Screenshots

Main Dashboard:


## How to Run
Clone the repository:

```
git clone https://github.com/vyllian/pwa-weather.git
cd pwa-weather
```

Install dependencies:

```
npm install
```

Create a .env file in the root directory and add your API keys:

```
VITE_WEATHER_API_KEY=your_openweather_key
VITE_UNSPLASH_API_KEY=your_unsplash_key
```

Run Development Server:

```
npm run dev
```

## Challenges & Learning Outcomes
During development, I focused on:
- State Orchestration: Solving "waterfall" fetching issues by consolidating logic into a custom useWeather hook using Promise.all.
- Performance Optimization: Implementing useTransition to keep the UI responsive during heavy state updates and pre-loading background assets to prevent "pink-screen" flickers.
- Data Reliability: Building robust session storage wrappers with error handling to manage app state persistence safely.
- Atomic Design: Structuring the component library into Atoms, Organisms, and Templates for maximum reusability.
- PWA Lifecycle: Handling service worker registration and manifest configurations for an "App-like" feel.