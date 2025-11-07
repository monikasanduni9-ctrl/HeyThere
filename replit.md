# QA Bug Tracker

A professional QA bug tracking tool with AI-powered validation and analysis capabilities.

## Overview

This application helps teams manage and validate software bugs efficiently. It features comprehensive bug tracking, intelligent duplicate detection, automated AI analysis, and data export capabilities.

## Features

### Bug Management
- **CRUD Operations**: Create, read, update, and delete bug reports
- **Bug Fields**: ID, Title, Description, Status, Responsible Person, Date
- **Status Tracking**: Open, In Progress, Fixed, Verified, Closed
- **Visual Warnings**: Highlights bugs missing status or responsible person

### AI-Powered Analysis
- **Duplicate Detection**: Automatically identifies similar bug titles and descriptions
- **Missing Field Detection**: Finds bugs lacking status or responsible person
- **Smart Suggestions**: AI recommends appropriate status and person assignments
- **Bug Summaries**: Generates concise AI summaries for each bug report

### Filtering & Organization
- **Status Filtering**: Filter bugs by status (Open, Fixed, Verified, etc.)
- **Person Filtering**: Filter by responsible person or show unassigned bugs
- **Dashboard Metrics**: Total bugs, open, fixed, verified, and unassigned counts

### Data Export
- **CSV Export**: Export bug data in CSV format
- **JSON Export**: Export bug data in JSON format

## Technology Stack

### Frontend
- React with TypeScript
- Wouter for routing
- TanStack Query for data fetching
- Shadcn UI components
- Tailwind CSS for styling
- Date-fns for date formatting

### Backend
- Express.js server
- OpenAI API for AI analysis
- In-memory storage (MemStorage)
- Zod for validation

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── MetricCard.tsx
│   │   │   ├── FilterBar.tsx
│   │   │   ├── BugTable.tsx
│   │   │   ├── BugFormModal.tsx
│   │   │   └── AIAnalysisPanel.tsx
│   │   ├── pages/
│   │   │   └── HomePage.tsx  # Main application page
│   │   └── lib/
│   │       └── queryClient.ts
├── server/
│   ├── routes.ts             # API endpoints
│   └── storage.ts            # Data storage layer
├── shared/
│   └── schema.ts             # Shared TypeScript types
└── design_guidelines.md      # UI/UX design specifications
```

## API Endpoints

- `GET /api/bugs` - Fetch all bugs
- `GET /api/bugs/:id` - Fetch a single bug
- `POST /api/bugs` - Create a new bug
- `PATCH /api/bugs/:id` - Update a bug
- `DELETE /api/bugs/:id` - Delete a bug
- `POST /api/bugs/analyze` - Run AI analysis on all bugs

## Setup Requirements

### OpenAI API Key
The AI analysis feature requires an OpenAI API key. To use this feature:
1. Obtain an API key from OpenAI
2. Add it as `OPENAI_API_KEY` in your environment secrets
3. The AI Agent button will analyze bugs and provide insights

## Recent Changes

- **November 7, 2024**: Initial application setup with full feature set
  - Implemented bug CRUD operations with validation
  - Added OpenAI integration for AI-powered bug analysis
  - Created comprehensive UI with dashboard, filters, and modals
  - Implemented CSV and JSON export functionality
  - Added in-memory storage with sample bug data

## User Preferences

- Uses modern design patterns based on Linear and Material Design
- Clean, minimal interface focused on productivity
- Generous spacing for reduced cognitive load
- Status color coding for quick visual identification
- Responsive design for desktop and mobile devices
