# Pronovia — AI Document Search UI

A modern React-based UI concept for an AI-powered document search application, inspired by ChatGPT / Perplexity style interactions.

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone git@github.com:anhhh895/pronovia-draft.git
   cd pronovia-draft
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173`.

## 🛠 Features

- **Scope Selection**: Choose between QMS, Specs, and Processes.
- **Per-Scope Chat History**: Conversations are isolated and managed per scope.
- **Mock AI Intent**: Simple keyword detection (find, list, show) to demonstrate different response types (text vs. document cards).
- **Outplace Navigation**: Document details open in new tabs to keep your chat context alive.
- **Persistence**: Chat history is saved in `localStorage`.

## 📄 Documentation

For a detailed breakdown of the application flow and architecture, see [WALKTHROUGH.md](./WALKTHROUGH.md).

## 🧰 Tech Stack

- **React 18** + **Vite**
- **CSS Modules** for scoped styling
- **Lucide React** for icons
- **React Router v6** for navigation
