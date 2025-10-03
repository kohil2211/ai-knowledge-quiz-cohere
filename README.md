# AI-Assisted Knowledge Quiz (Cohere) - Ready ZIP

## Overview
This project is a React + Vite frontend and Express backend that generates 5 MCQs for a chosen topic using Cohere (optional). If Cohere is not configured or fails, the server falls back to mock questions.

## Run locally
1. Install root dev tool:
   npm install

2. Backend:
   - (optional) add your Cohere key to server/.env: COHERE_API_KEY=your_key
   - cd server
   - npm install
   - node server.js

3. Frontend:
   cd client
   npm install
   npm run dev

Or from root:
   npm install
   npm run dev

## Notes
- The server listens on port 4000.
- The client runs on Vite (default 5173).
- The frontend calls http://localhost:4000/api/questions
- This ZIP includes Tailwind CSS and small micro-interactions.
