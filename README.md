# Lead Management CRM (MVP)

This project is a basic Lead Management CRM built as part of the Gharpayy assignment. It is designed as a functional MVP that demonstrates how leads can be captured, managed, and tracked through a simple pipeline.

The system includes a backend built with FastAPI and a frontend implemented within the provided React repository. It supports core CRM operations such as lead creation, status updates, ownership assignment, visit scheduling, and dashboard insights.

------------------------------------------------------------

## Features

- Capture new leads with name, phone number, and source
- View all leads in a structured format
- Update lead status (New, Contacted, Visit Scheduled, Closed)
- Assign an owner to each lead
- Schedule visit dates for leads
- Dashboard displaying:
  - Total number of leads
  - Status-wise distribution

------------------------------------------------------------

## Tech Stack

Frontend:
- React (within the provided repository)
- Vite (development server)

Backend:
- FastAPI (Python)

Communication:
- REST API (JSON-based requests)

------------------------------------------------------------

## Project Structure

The project is organized as follows:

Root Folder:
- README.md
- package.json
- src/ (frontend code)
- backend/ (FastAPI backend)

Frontend:
- src/routes/crm.tsx (CRM page implementation)

Backend:
- backend/main.py (API implementation)

------------------------------------------------------------

## Backend Setup

1. Navigate to backend folder:

cd backend

2. Install dependencies (if not already installed):

pip install fastapi uvicorn

3. Run the server:

uvicorn main:app --reload

4. Backend will be available at:

http://127.0.0.1:8000

5. API documentation (Swagger UI):

http://127.0.0.1:8000/docs

------------------------------------------------------------

## Frontend Setup

1. Navigate to project root:

cd ops1g-main

2. Install dependencies:

npm install

3. Start development server:

npm run dev

4. Frontend will be available at:

http://localhost:8080

------------------------------------------------------------

## Access CRM Page

Open the following URL in browser:

http://localhost:8080/crm

------------------------------------------------------------

## API Endpoints

POST /leads  
Creates a new lead

GET /leads  
Returns all leads

PUT /leads/{lead_id}?status=value  
Updates lead status

PUT /assign/{lead_id}?owner=value  
Assigns owner to lead

PUT /schedule/{lead_id}?visit_date=value  
Schedules a visit

GET /dashboard  
Returns total leads and status summary

------------------------------------------------------------

## Data Handling

- Data is stored in-memory using a list
- Each lead includes:
  - id
  - name
  - phone
  - source
  - status
  - owner
  - visit_date
  - created_at

This approach keeps the system simple and focused on functionality. It can be extended to use a database in production.

------------------------------------------------------------

## Design Decisions

- Chose FastAPI for simplicity and speed of development
- Used REST APIs for clear separation of concerns
- Kept frontend minimal and functional to focus on workflow
- Implemented core CRM features rather than UI-heavy design
- Ensured all features are usable end-to-end

------------------------------------------------------------

## Future Improvements

- Database integration (PostgreSQL or MongoDB)
- Authentication and role-based access
- Advanced filtering and search
- Improved UI with component libraries
- Deployment to cloud platforms

------------------------------------------------------------

## Author

Bhavya Sri