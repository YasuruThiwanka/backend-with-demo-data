# Internship Management Portal

This project is a full-stack internship management portal built with a Node.js and Express backend, and a frontend composed of HTML, CSS, and vanilla JavaScript. The application provides separate interfaces for students, companies, and administrators to manage internship postings, applications, and user data.

The entire "database" is a single JSON file (`/data/demo.json`) that is read from and written to by the API.

## Project Structure

```
/
├── server.js           # Main Express server file
├── package.json        # Project dependencies and scripts
├── api/                # API route handlers
│   ├── students.js
│   ├── companies.js
│   ├── internships.js
│   └── applications.js
├── data/               # Data storage
│   ├── demo.json       # The live "database" file
│   └── demo.json.bak   # A backup of the initial data
├── public/             # Static frontend files
│   ├── index.html      # Landing page
│   ├── login.html
│   ├── registration.html
│   ├── admin/
│   ├── company/
│   └── student/
├── scripts/            # Helper scripts
│   ├── seed.js         # Seeds the database with initial data
│   └── reset.js        # Resets the database to its initial state
└── utils/              # Utility functions
    └── data.js         # Atomic JSON file read/write handler
```

## Features

- **RESTful API**: A complete API for CRUD operations on students, companies, internships, and applications.
- **Static File Serving**: Serves all frontend HTML, CSS, and JS from a `/public` directory.
- **Atomic Data Operations**: Ensures the `demo.json` file is not corrupted during writes.
- **Role-based Views**: Separate dashboard experiences for Students, Companies, and Admins.
- **Dynamic Frontend**: Client-side JavaScript fetches data from the API to populate all views dynamically.
- **Data Management Scripts**: Easily seed or reset the application's data.

## Setup and Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd internship-management-portal
    ```

2.  **Install dependencies:**
    You will need Node.js installed.
    ```bash
    npm install
    ```

## Running the Application

### Development Mode

To run the server with `nodemon`, which automatically restarts on file changes:
```bash
npm run dev
```
The server will be available at `http://localhost:3000`.

### Production Mode

To run the server in a standard production mode:
```bash
npm start
```

## Managing the Data

The project comes with helper scripts to manage the `demo.json` data file.

### Seeding the Database

To populate the database with the initial, rich dataset (e.g., after a fresh clone):
```bash
npm run seed
```

### Resetting the Database

If you have made changes to the data through the API and want to restore it to its original state:
```bash
npm run reset
```
This will overwrite the current `demo.json` with the contents of `demo.json.bak`.

## API Endpoints

The API provides the following endpoints:

- `GET /api/students`
- `GET /api/students/:id`
- `POST /api/students`
- `PATCH /api/students/:id`
- `DELETE /api/students/:id`

- `GET /api/companies`
- `GET /api/companies/:id`
- `POST /api/companies`
- `PATCH /api/companies/:id`
- `DELETE /api/companies/:id`

- `GET /api/internships`
- `GET /api/internships/:id`
- `POST /api/internships`
- `PATCH /api/internships/:id`
- `DELETE /api/internships/:id`

- `GET /api/applications`
- `GET /api/applications?expand=1` (Enriches response with student, internship, and company data)
- `GET /api/applications/:id`
- `POST /api/applications`
- `PATCH /api/applications/:id`
- `DELETE /api/applications/:id`
