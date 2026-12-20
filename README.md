# Cloud Incident Management System

A MERN-stack web application that helps teams record, assign, track, and resolve cloud infrastructure and application incidents through a centralized dashboard.

## Project Overview

When a server or application experiences an issue, teams need a simple way to record the incident, assign responsibility, track its status, and document the resolution.

This project provides a centralized dashboard to manage incidents efficiently.

## Features

- Dashboard with incident statistics.
- Create, view, update, and delete incidents.
- Four severity levels: Low, Medium, High, Critical.
- Three incident statuses: Open, Investigating, Resolved.
- Assign incidents to team members.
- Add resolution notes.
- Search and filter incidents.
- Input validation and error handling.
- Responsive user interface.

## Screenshots

### Dashboard
![Cloud Incident Management Dashboard](screenshots/dashboard.png)

### Incident Form
![Create Incident Form](screenshots/Incident_Form.png)

## Technology Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB Atlas
- Mongoose

**Development Tools**
- Visual Studio Code
- Git and GitHub
- CodeZero
- Claude AI

## Application Architecture

The application follows a client-server architecture:

React Frontend → Express REST API → Mongoose → MongoDB Atlas

1. Users interact with the React dashboard.
2. The frontend sends HTTP requests to the Express backend.
3. Express handles API requests and validation.
4. Mongoose communicates with MongoDB.
5. The backend returns responses to the frontend.

## Project Structure

```text
cloud-incident-management-system/
├── backend/
│   ├── models/
│   │   └── Incident.js
│   ├── routes/
│   │   └── incidentRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConfirmDialog.jsx
│   │   │   ├── IncidentForm.jsx
│   │   │   ├── IncidentTable.jsx
│   │   │   └── StatsCards.jsx
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
├── screenshots/
│   ├── dashboard.png
│   └── incident-form.png
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/PrernaGaikwad95/cloud-incident-management-system.git
cd cloud-incident-management-system
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string.

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:3000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

Base URL: `/api/incidents`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all incidents |
| GET | `/:id` | Retrieve an incident by ID |
| POST | `/` | Create an incident |
| PUT | `/:id` | Update an incident |
| DELETE | `/:id` | Delete an incident |

## Testing

The following operations were tested:

- Creating incidents through the application and API.
- Retrieving incident records.
- Updating incident status and assignment.
- Deleting incidents.
- Checking database persistence.
- Checking validation and API responses.

## AI-Assisted Development

AI tools were used as development assistants during the project.

### CodeZero

CodeZero was used in Visual Studio Code to assist with:

1. Generating the Mongoose Incident schema.
2. Creating Express CRUD API route structures.
3. Implementing request validation.
4. Handling invalid MongoDB IDs and API errors.
5. Assisting with backend configuration.

### Claude AI

Claude AI was used to assist in generating the React frontend structure and UI components, including the dashboard, incident form, incident table, and statistics cards.

AI-generated code was integrated, reviewed, and tested during development.

## Limitations and Future Improvements

- User authentication and role-based access control.
- Integration with real-time cloud monitoring services.
- Automated incident alerts and email notifications.
- Incident activity history and reporting.

## Conclusion

The Cloud Incident Management System demonstrates the development of a full-stack application using the MERN stack, REST API integration, MongoDB database operations, and incident tracking through a user-friendly dashboard.