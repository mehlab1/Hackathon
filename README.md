# Hackathon Frontend - React + Supabase

A modern React application with Supabase backend integration.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A Supabase project

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory and add the following variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_APP_ENV=development
```

**Where to find these values:**
- Go to your Supabase project dashboard
- Navigate to Settings > API
- Copy the "Project URL" for `VITE_SUPABASE_URL`
- Copy the "anon public" key for `VITE_SUPABASE_ANON_KEY`

### 3. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 4. Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable React components
├── pages/              # Page components (Home, Login, Dashboard)
├── lib/                # Utility libraries (Supabase client)
├── styles/             # CSS files for components
├── hooks/              # Custom React hooks
├── utils/              # Helper functions
├── App.jsx             # Main app component with routing
├── App.css             # Global app styles
├── main.jsx            # Entry point
└── index.css           # Base styles
```

## Features

- ✅ React 18 with Vite
- ✅ React Router for navigation
- ✅ Supabase authentication
- ✅ Supabase database integration
- ✅ Modern UI with CSS
- ✅ Environment variable configuration

## Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Set up authentication (Email/Password is enabled by default)
3. Create your database tables as needed
4. Update Row Level Security (RLS) policies for your tables

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Next Steps

1. Set up your Supabase database schema
2. Configure Row Level Security policies
3. Add more pages and components as needed
4. Customize the styling to match your brand
