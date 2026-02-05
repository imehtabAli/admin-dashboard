
Admin Dashboard – React Project

Admin dashboard built with React to demonstrate real-world frontend architecture, state management, API handling, and UI patterns.

This project focuses on clarity, correctness, and realistic tradeoffs, not flashy demos.

🚀 Features

Authentication using DummyJSON

Protected routes and layouts

Users management (list, search, pagination, create, edit, delete)

Optimistic UI updates

User details view

Dashboard with KPIs and charts

Settings page with profile and logout

Centralized API handling with Axios

Clean, maintainable CSS (no inline styles)

🧱 Tech Stack

React

React Router

Redux Toolkit (auth only)

Axios

Recharts

DummyJSON API

Plain CSS

🗂️ Project Structure
src/
├── api/            # Axios instance & interceptors
├── components/     # Reusable UI components
├── pages/          # Route-level pages
├── store/          # Redux auth slice
├── utils/          # Helpers (error handling, etc.)
├── App.jsx
├── App.css
└── main.jsx

🔐 Authentication Flow

Login via DummyJSON

Access token stored in localStorage

Axios interceptor attaches token automatically

Protected routes check auth state

Logout clears token and state

👥 Users Management

Pagination & debounced search

Create, edit, and delete users

Optimistic updates for better UX

Handles mock API limitations explicitly

📊 Dashboard

Derived statistics (not hardcoded)

Line chart for user growth

Clean KPI cards

No inline styling

⚙️ Settings

Fetches authenticated user via /auth/me

Displays username and email

Logout action duplicated for UX
