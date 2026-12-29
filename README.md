# FastTrack

FastTrack is a logistics website project developed for the Basics of Information Systems course. It combines a React and TypeScript frontend with an Express and PostgreSQL backend.

## Features

The frontend includes interfaces for registration and login, order creation and details, public tracking, price calculation, payments, and insurance claims. It also includes a dashboard.

The backend contains registration, user login, and administrator login routes. This is a course project; an interface does not imply that every workflow is connected to the backend.

## Project structure

`frontend/` contains the React application built with Vite. `backend/` contains the TypeScript Express server and its PostgreSQL connection.

## Run the frontend

Install Node.js and npm, then run:

```sh
cd frontend
npm install
npm run dev
```

## Backend setup

Install dependencies in `backend/` with `npm install`. Configure PostgreSQL connection settings in `backend/src/index.ts` and provide `PGPASSWORD` through the environment or an untracked `.env` file.

The queries expect `users` and `admins` tables. No migration or backend start script is supplied; review the queries and TypeScript configuration before starting the server. The configured port is 5000.
