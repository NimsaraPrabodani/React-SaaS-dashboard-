# React SaaS Dashboard

A modern and interactive SaaS Admin Dashboard UI built with React. This project focuses on frontend development, reusable components, interactive user interfaces, data visualization, and theme management.

## Overview

The React SaaS Dashboard is a frontend-focused web application designed to provide a clean and user-friendly interface for managing dashboard information, viewing analytics, managing users, and customizing application settings.

The project was developed to gain practical experience with React and modern frontend development techniques.

## Features

### Dashboard
- Modern dashboard overview.
- Statistics cards displaying business metrics.
- Interactive analytics charts.
- Revenue and orders visualization.
- Recent activity section.
- Date range selection.

### User Management
- Display users in a structured table.
- Search users by name or email.
- Add new users through a form.
- User role selection.
- User status indicators.

### Settings
- Profile information fields.
- Appearance settings.
- Email notification preferences.
- Security alert preferences.
- Save confirmation message.

### Theme Management
- Light Mode and Dark Mode.
- Global theme management using React Context API.
- Consistent theme colors across application pages.
- Theme preference saved using browser local storage.

### Navigation
- Navigation between Dashboard, Users, and Settings.
- React Router DOM for page routing.
- Reusable navigation components.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| React Router DOM | Page navigation |
| React Context API | Global theme management |
| Recharts | Analytics and data visualization |
| Lucide React | Icons |
| CSS | Styling and layouts |
| Vite | Development environment and build tool |

## Project Structure

```text
src/
├── components/
│   ├── Sidebar.jsx
│   ├── Navbar.jsx
│   ├── StatCard.jsx
│   └── AnalyticsChart.jsx
│
├── context/
│   └── ThemeContext.jsx
│
├── pages/
│   ├── Dashboard.jsx
│   ├── Users.jsx
│   └── Settings.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/NimsaraPrabodani/React-SaaS-dashboard-.git
```

### 2. Navigate to the project folder

```bash
cd React-SaaS-dashboard-
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

Visit the local URL provided by Vite, usually:

```text
http://localhost:5173/
```

## Learning Outcomes

Through this project, I gained practical experience in:

- Building reusable React components.
- Managing component state using React Hooks.
- Implementing global state using the Context API.
- Managing application navigation with React Router.
- Creating interactive forms and user interfaces.
- Visualizing data using Recharts.
- Implementing Light and Dark Mode.
- Organizing a React project using a component-based structure.
- Styling interfaces with CSS.

## Project Scope

This is a frontend-focused project.

The dashboard currently uses sample data and React state for demonstration purposes. It does not include a connected backend API or database. User changes made in local React state are not permanently stored.

## Future Improvements

- Backend API integration.
- Database integration for persistent user management.
- User authentication and authorization.
- Dynamic analytics using real application data.
- Responsive mobile navigation.

## Author

**Nimsara Prabodani**

GitHub: [NimsaraPrabodani](https://github.com/NimsaraPrabodani)

Project Repository: [React SaaS Dashboard](https://github.com/NimsaraPrabodani/React-SaaS-dashboard-)

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback!
