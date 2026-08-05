# 🤖 React Native Gemini AI Chatbot

A modern, high-performance mobile AI chat application built with **React Native**, **TypeScript**, and **Redux Toolkit**. The app integrates **Google's Gemini 1.5 Flash API** using **RTK Query** for asynchronous data fetching, native markdown rendering, and fluid keyboard-aware UI layouts.

---

## 🚀 Key Features

* **Instant Optimistic UI:** Appends user messages to the chat thread immediately upon sending for zero-latency feedback.
* **RTK Query API Layer:** Handles asynchronous HTTP interactions with the Google Gemini API, including automatic request state management (`isLoading`, error handling).
* **Native Markdown Rendering:** Uses `react-native-enriched-markdown` to format Gemini responses (code snippets, bold text, bullet points) natively without WebViews.
* **Fluid Keyboard Handling:** Employs `react-native-keyboard-controller` (`KeyboardStickyView`) to ensure smooth, native input bar transitions when the soft keyboard toggles.
* **State Management:** Centralized Redux store (`chatSlice`) managing local message history, timestamps, and role-based message layout (User vs. Model).
* **Type-Safe Architecture:** Built entirely with strict TypeScript interfaces for navigation parameters, API payloads, and component props.

---

## 🛠️ Tech Stack & Dependencies

* **Framework:** React Native (Fabric / New Architecture)
* **Language:** TypeScript
* **State Management:** Redux Toolkit & RTK Query
* **AI Provider:** Google Gemini API (`gemini-1.5-flash`)
* **UI Components:** 
  * `react-native-enriched-markdown`
  * `react-native-keyboard-controller`
  * `react-native-safe-area-context`
  * `@react-navigation/native-stack`

---

## 📁 Project Architecture

```text
src/
├── components/          # Reusable UI elements (e.g., ChatBox input bar)
├── constants/           # Global configuration & API Key management
├── navigators/          # React Navigation stacks and type definitions
├── screens/             # View containers (ChatScreen, HomeScreen)
├── store/               # Redux state & API layers
│   ├── api.ts           # RTK Query mutation endpoints for Gemini REST API
│   ├── chatSlice.ts     # Local UI state slice for conversation history
│   └── index.ts         # Centralized Redux store configuration
└── types/               # TypeScript interfaces (Message models, Navigation props)
