# School Management System

A modern, responsive School Management System built with React (Frontend) and Node.js (Backend).

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Lucide React (Icons)
- **Backend**: Node.js, Express
- **Design**: Modern, clean, with soft shadows and animations.

## Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

## Setup Instructions

This project is divided into two parts: `client` and `server`.

### 1. Backend (Server)

Navigate to the `server` directory and install dependencies:

```bash
cd server
npm install
```

Start the server:

```bash
npm start
# or for development with auto-restart
npm run dev
```

The server will run on `http://localhost:5000`.

### 2. Frontend (Client)

Open a new terminal, navigate to the `client` directory and install dependencies:

```bash
cd client
npm install
```

Start the development server:

```bash
npm run dev
```

The application will launch in your browser (usually at `http://localhost:5173`).

## Features Implemented
- **7-Panel Architecture**: Specific dashboards and navigation for Admin, Student, Teacher, HOD, Director, Accountant, and Parent.
- **Dynamic Role Switching**: Toggle between different user roles using the dropdown in the header to preview all dashboards.
- **Responsive Layout**: Sidebar navigation that is collapsible on mobile devices.
- **Modern UI**: Clean typography (Inter font), soft shadows, and rounded corners.
- **Dashboard**: Animated stats cards and recent activity feed using Framer Motion.
- **Routing**: Setup with React Router (placeholders for other pages).
- **Backend**: Basic Express server setup with mock authentication middleware.
