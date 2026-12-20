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

I used Code0 (VS Code Extension) during the initial backend development. After reaching the free usage limit, I continued the remaining development manually and used Claude AI for assistance with the React frontend.

### Code0 – Tasks and Verification

**1. Mongoose Schema Development**
- Code0 helped generate the Mongoose schema for incident records.
- I reviewed the fields and verified data storage through MongoDB operations.
- **Outcome:** Incident data could be stored and retrieved successfully.

**2. Express CRUD API Development**
- Code0 assisted in generating Express CRUD route structures.
- I tested the GET, POST, PUT and DELETE endpoints using PowerShell.
- **Outcome:** The main incident management API operations worked successfully.

**3. API Validation and Error Handling**
- Code0 assisted with request validation and handling invalid MongoDB IDs and API errors.
- I tested API requests and checked their responses.
- **Outcome:** Common API errors were handled appropriately.

**4. Backend Configuration**
- Code0 assisted with backend configuration and setup.
- I independently started the server, verified the MongoDB Atlas connection and checked Git ignore configuration.
- **Outcome:** The backend connected successfully to MongoDB Atlas, and environment credentials were excluded from Git.

### Development After Code0 Usage Limit

After reaching the free usage limit of Code0 (51/50 requests), I continued development manually. I used Claude AI to assist with the React frontend structure and components.

I integrated the frontend with the backend, tested CRUD workflows through the UI, verified database operations and debugged issues during development.

### Independent Learning

I reviewed and tested the implementation rather than relying blindly on AI-generated code. This helped me understand the application architecture, API communication, database integration and debugging process.

## Conclusion

The Cloud Incident Management System demonstrates the development of a full-stack application using the MERN stack, REST API integration, MongoDB database operations, and incident tracking through a user-friendly dashboard.