// src/data/mobileProjects.js
// Central place for your mobile projects' content.

export const mobileProjects = [
  {
  slug: "weather-ai",
  title: "Weather AI",
  platform: "Android",
  stackLine: "Kotlin • Jetpack Compose • OpenWeather API • OpenAI API •TTS",
  summary:
  "Real-time weather with an AI assistant that answers natural questions, speaks forecasts aloud, and adapts to your location. Supports current, hourly, and daily views with smart tips like umbrella/wardrobe guidance, sunrise/sunset, wind, UV, and humidity. Built with Kotlin + Jetpack Compose using MVVM, Coroutines/Flow, Retrofit, Room caching, and graceful offline/permission fallbacks for a smooth, battery-friendly experience.",
  problem:
    "Most weather apps show data but lack interactive, voice-based explanations or context-aware summaries. Users need a hands-free, intelligent way to get weather updates and advice.",
  solution:
    "Weather AI delivers live weather updates using the OpenWeather API and integrates an AI assistant that understands user queries, speaks results aloud, and offers useful insights like 'Do I need an umbrella today?' or 'What should I wear?'. The app features a clean Compose UI, offline caching, and efficient state management for smooth performance.",
  role:
    "Solo Android Developer (Kotlin/Jetpack Compose). Designed and developed the entire app including UI, API integration, AI response logic, and TTS features. Implemented repository pattern with MVVM architecture, optimized network calls with Coroutines & Flow, handled GPS permissions and fallbacks, and managed publishing on Google Play with full testing and design compliance.",
  highlights: [
    "AI assistant that understands natural language weather queries",
    "Text-to-Speech for spoken forecasts and summaries",
    "Real-time weather data from OpenWeather API (current + forecast)",
    "Offline caching with Room database and graceful network fallback",
    "Dynamic UI with Jetpack Compose and animated cards",
    "MVVM architecture with Repository pattern and Hilt DI",
    "Play Store publishing with custom app icon, privacy policy, and screenshots"
  ],
  tech: [
    "Kotlin",
    "Jetpack Compose",
    "Coroutines / Flow",
    "Retrofit",
    "OpenWeather API",
    "Room",
    "Text-to-Speech (TTS)",
    "Hilt (DI)",
    "Navigation Compose"
  ],
  tools: ["Android Studio", "Postman", "Figma", "GitHub", "Google Play Console"],
  repoUrl: "https://github.com/KaukabFarrukh/WeatherApp2",   
  playStoreUrl: "https://play.google.com/store/apps/details?id=kaukab.farrukh.weather", // replace with your real Play Store link
  demoUrl: "", // optional: YouTube demo or APK link
  screenshots: [
    "/assets/mobile/phonedarkmain.png",
    "/assets/mobile/newAIscreen.png",
    "/assets/mobile/globalforecast.png",
    "/assets/mobile/phonedarkerror.png"
  ]
},


  {
  slug: "care-support",
  title: "Care Support",
  platform: "iOS",
  stackLine: "Swift • SwiftUI • Firebase • Local Storage",
  summary:
    "A personal health companion app designed for elderly users to manage their daily well-being with simplicity and comfort.Users can log vitals such as heart rate, temperature,blood sugar etc,maintain a private diary, and view personalized health insights. The app includes a calendar for tracking age automatically from date of birth, and a resource library with nutrition and wellness links. Built with SwiftUI and Firebase, it ensures a smooth experience and secure data handling — thoughtfully designed to make digital care effortless.",
  problem:
    "Elderly users often struggle to track their health vitals and daily activities using complex healthcare apps. They need a simple and private solution to manage their well-being in one place.",
  solution:
    "Care Support provides an easy way to log daily vitals like blood sugar and heart rate, write personal notes in a diary, and access curated health and nutrition links. User profiles (name and age) are securely saved with Firebase Authentication, while diary and vitals are stored locally for privacy.",
  role:
    "iOS Developer (Swift/SwiftUI/Firebase). Developed several key frames of the app including the main screen, diary, vitals, calendar, and useful links library. Implemented local storage functionality for the diary frame and vitals tracking, allowing users to record heart rate, blood sugar, and other health data using a numeric pad. Added calendar functionality where users can input their date of birth and have their age calculated and stored automatically in the diary. Designed and built the frame library with curated health and nutrition links. Implemented a 3-way account deletion process required by Apple for App Store approval and resolved iPad responsiveness issues during publishing.",
  highlights: [
    "User authentication with Firebase",
    "Personal diary for daily notes and reflections",
    "Local tracking of health vitals (blood sugar, heart rate, etc.)",
    "Profile management with name and age",
    "Curated health and nutrition resource links",
    "Clean, senior-friendly SwiftUI interface"
  ],
  tech: [
    "Swift",
    "SwiftUI",
    "Firebase Auth",
    "UserDefaults / CoreData (for local storage)"
  ],
  tools: ["Xcode", "Figma", "Firebase Console", "GitHub"],
  repoUrl: "https://github.com/miki1981-max/CareService.git",
  appStoreUrl: "https://apps.apple.com/app/careservice/id6746278630",
  demoUrl: "",                                                // add TestFlight link later
  screenshots: [
    "/assets/mobile/care1.png",
    "/assets/mobile/care2.png",
    "/assets/mobile/care5.png",
    "/assets/mobile/care4.png"
  ]
},

  {
    slug: "tax-shield",
    title: "Tax Shield",
    platform: "React Native",
    stackLine: "React Native • AI Tax Assistant • OCR • Offline-first • Secure Sync",
    summary:
      "A full-stack finance automation app for freelancers and small businesses to manage expenses, taxes, and reports using AI, OCR, and offline-first architecture",
    problem:
    "Users needed an automated, mobile-first way to log expenses,scan receipts, extract key tax data, categorize expenses, and visualize insights — even with intermittent connectivity.",
    solution:
    "A React Native app featuring OCR-based receipt scanning, encrypted offline storage, AI-assisted tax insights, and real-time sync with a secure backend. Users can visualize their financial data with dynamic charts and summaries for better decision-making.",
    role:
    "Full-stack developer responsible for architecture, OCR integration, state management, secure data storage, and API design. Implemented AI-powered analysis and analytics dashboard using chart components.",
    highlights: [
      "Easy to add/delete expenses in log expenses category either in detail or a quick add",
      "OCR receipt scanning using Expo Camera + Tesseract.js for text extraction",
      "Auto expense categorization from scanned receipts and manual entries",
      "AI-powered tax forecast and deductions advice via OpenAI API",
      "Offline-first design using SQLite/WatermelonDB and delta sync on reconnect",
      "Interactive charts for expense breakdowns and tax summaries (Recharts/React Native SVG)",
      "Encrypted local storage using Expo SecureStore for user tokens and sensitive data",
      "Custom Node/Express REST API hosted on Railway for data sync and analytics",
      "Expo EAS workflow configured for automated test and production builds"
    ],
    tech: [
      "React Native",
      "Expo",
      "TypeScript",
      "Zustand",
      "Tesseract.js (OCR)",
      "Recharts / React Native SVG",
      "Expo SecureStore",
      "Custom Node/Express API",
      "OpenAI API"
    ],
    tools: ["VS Code", "Expo EAS", "GitHub"],
    repoUrl: "https://github.com/KaukabFarrukh/tax-shield-new", 
    demoUrl: "",                                              
    screenshots: [
      "/assets/mobile/tax6.png",
      "/assets/mobile/tax3.png",
      "/assets/mobile/tax2.png",
      "/assets/mobile/tax5.png"

    ]
  }
]
