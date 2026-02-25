# Pronovia — AI Document Search Application

A modern React-based UI for AI-powered document search with per-scope conversation management.

## Key Features

### 1. Scope Selection
- Select between three domains: **QMS**, **Specs**, and **Processes**.
- Each scope has its own isolated conversation history.

### 2. Conversation Management
- **Sidebar**: Manage multiple chats per scope.
- **Auto-titling**: Conversation titles are automatically derived from the first user message.
- **Persistence**: Chat history is persisted to `localStorage`.
- **New Chat**: Easily start fresh interactions.
- **Deletions**: Clean up your conversation list with trash icons.

### 3. AI Interaction Flow
- **Thinking State**: Visual feedback while AI "thinks".
- **Information Extraction**: Structured text responses with interactive citations.
- **Document List**: Card-based search results for matching queries.
- **Intent Simulation**: Basic keyword detection (e.g., "find", "list") triggers document cards.

### 4. Advanced UI Components
- **Source Popover**: Click sources to see document metadata and open the file.
- **Document Cards**: Scannable metadata, tags, and summary.
- **Outplace Navigation**: Document detail pages open in a separate browser tab to preserve chat context.

---

## Technical Architecture

- **Framework**: React 18 + Vite
- **Styling**: Vanilla CSS Modules (Scoped)
- **Icons**: Lucide React
- **Routing**: React Router v6
- **State**: Custom Hook (`useConversationManager`) with derived state for scope isolation.

---

## Verification Results

The application has been verified to:
- **Compile cleanly**: `npm run build` succeeds without errors.
- **Maintain Scope Isolation**: Creating a chat in "QMS" does not show up in "Specs".
- **Persist State**: Refreshing the browser preserves conversation history.
- **Handle Navigation**: Clicking document cards opens the detail page in a new tab correctly.
