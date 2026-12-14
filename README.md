# Personal Event Planner

An AI-enhanced React and Vite web application designed to help users schedule, view, and manage personal and professional events. Built with React Context API for state management, React Router for navigation, and an integrated AI Event Assistant following responsible AI practices.

## Features

- **User Authentication:** Account registration and login with form validation (non-empty checks, valid email formatting, and minimum password length).
- **Event Management (CRUD):** Create, view, edit, and delete events with details including event name, date, time, location, and description.
- **AI Event Assistant:** Generates event descriptions, meeting agendas, and preparation checklists based on event details, complete with loading states, error handling, AI labeling, editable output before saving, and a responsible AI review notice.
- **Navigation & Help Center:** Fixed top navigation header linking to Dashboard, Add Event, and Help, plus a dedicated Help page covering all workflows and responsible AI usage.
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile viewports.

## Tech Stack

- **Frontend:** React, Vite, React Router (`react-router-dom`)
- **State Management:** React Context API (`AuthContext`, `EventContext`)
- **Styling:** Custom responsive CSS
- **AI Integration:** OpenRouter Chat Completions API via `fetch()` with an automatic asynchronous simulated fallback

## Installation & Running Locally

1. Navigate to the project directory:
   ```bash
   cd personal-event-planner