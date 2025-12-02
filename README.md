# Employee Management System

Hey! This is a full-stack HR application I built for managing employee profiles, feedback, and absence requests. It has role-based access control so different users can see different things depending on their role.

## What's Inside?

I built this with a clean, modular approach to keep things organized and maintainable.

### The Backend (ASP.NET Core)

The backend is built with ASP.NET Core 8.0 and follows some solid patterns:
- RESTful API with Swagger docs (makes testing super easy)
- Clean separation between Models, DTOs, Services, and Controllers
- Entity Framework Code-First approach with PostgreSQL
- JWT tokens for authentication
- Three user roles: Manager, Employee, and CoWorker (each with different permissions)

### The Frontend (React + TypeScript)

For the UI, I went with React 18 and TypeScript:
- Reusable components everywhere to keep things DRY
- Material-UI for a modern, professional look
- Context API for state management (kept it simple, no Redux needed here)
- Protected routes so users only see what they're allowed to

### Tech Stack

**Backend:**
- ASP.NET Core 8.0
- Entity Framework Core
- PostgreSQL
- JWT Bearer Authentication
- BCrypt for password hashing

**Frontend:**
- React 18 with TypeScript
- Material-UI (MUI) + MUI X Date Pickers
- React Router v6
- Axios for API calls
- Vite for fast builds

## What Can You Do With It?

### Role-Based Access

I implemented three different roles with specific permissions:

**Managers** have full control:
- Can see everyone's profiles (Managers, Employees, and CoWorkers)
- Access to all sensitive data (salaries, addresses, phone numbers, etc.)
- Can edit any employee's profile
- Review and approve/reject absence requests
- Leave feedback on employee profiles

**Employees** have limited access:
- Can only see their own profile (no peeking at others!)
- Full access to their own sensitive data
- Can edit their own information
- Submit absence requests
- View their request status

**CoWorkers** are somewhere in between:
- Can see their own profile completely
- Can view all Employee profiles but without sensitive data
- Cannot see other CoWorkers or Managers
- Can leave feedback on employee profiles
- No editing permissions

### Main Features

- Employee profiles with personal and professional info
- Automatic data filtering based on who's logged in
- Feedback system for peer reviews
- Absence request workflow with manager approvals
- Date pickers with validation (past dates for profiles, future dates for absences)
- Toast notifications for all user actions
- Secure JWT-based authentication

## Getting It Running

### What You'll Need

- .NET 8.0 SDK - [grab it here](https://dotnet.microsoft.com/download/dotnet/8.0)
- Node.js 18+ and npm - [download here](https://nodejs.org/)
- PostgreSQL 14+ - [get it here](https://www.postgresql.org/download/)

### Setting Up the Database

First, make sure PostgreSQL is installed and running. Then:

```bash
# Connect to PostgreSQL
psql -U postgres

# Create the database
CREATE DATABASE employeemanagement;
```

If your PostgreSQL username/password is different from `postgres/postgres`, just update the connection string in `backend/EmployeeManagement/appsettings.json`.

### Backend Setup

```bash
# Navigate to the backend folder
cd backend/EmployeeManagement

# Restore packages
dotnet restore

# Apply migrations (creates all the tables)
dotnet ef database update

# Run the server
dotnet run
```

If you don't have `dotnet ef` installed, run:
```bash
dotnet tool install --global dotnet-ef
```

The API will start at `http://localhost:5000` and you can play with it using Swagger at `http://localhost:5000/swagger`.

**Heads up:** The first time you run the app, it'll automatically seed the database with test users so you can start testing right away!

### Frontend Setup

```bash
# Go to the frontend folder
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will open at `http://localhost:3000` (or 3001 if 3000 is busy).

## Test Accounts

I've set up some test accounts so you can try out all the features:

| Role      | Username  | Email               | Password      |
|-----------|-----------|---------------------|---------------|
| Manager   | manager   | manager@test.com    | Password123!  |
| Employee  | employee1 | employee1@test.com  | Password123!  |
| Employee  | employee2 | employee2@test.com  | Password123!  |
| CoWorker  | coworker  | coworker@test.com   | Password123!  |

You can log in with either the username or email - both work!

## Try These Scenarios

### As a Manager
Login with `manager` / `Password123!` and you'll be able to:
- See all employees on the dashboard
- Click any employee to view their full profile (including salary, address, etc.)
- Edit anyone's information
- See all absence requests across the company
- Approve or reject pending requests

### As an Employee
Login with `employee1` / `Password123!` and you can:
- View your own complete profile
- Edit your personal information
- Request time off by clicking "New Request"
- Check the status of your absence requests
- That's it - you won't see other employees' profiles!

### As a CoWorker
Login with `coworker` / `Password123!` and try:
- Viewing employee profiles (notice sensitive fields are hidden)
- Leaving feedback on an employee's profile
- You can't edit profiles or view other CoWorkers

### Testing the Access Control

**Sensitive Data Test:**
1. Login as `coworker`
2. Click on any employee profile
3. Notice that Phone, Address, Salary, and Date of Birth are hidden
4. Logout and login as `manager`
5. View the same profile - now you'll see everything!

**Absence Workflow Test:**
1. Login as `employee1`
2. Go to your profile and click "New Request"
3. Submit an absence request for future dates
4. Logout and login as `manager`
5. Go to absence requests and approve/reject it
6. Login back as `employee1` and check the updated status

## Project Organization

```
├── backend/
│   └── EmployeeManagement/
│       ├── Controllers/          # API endpoints
│       ├── Models/               # Database entities
│       ├── DTOs/                 # Data transfer objects
│       ├── Services/             # Business logic
│       ├── Data/                 # DbContext and seed data
│       ├── Helpers/              # JWT utilities
│       └── Program.cs            # App configuration
│
├── frontend/
│   └── src/
│       ├── components/           # Reusable UI components
│       │   ├── common/          # Generic components
│       │   ├── employee/        # Employee features
│       │   ├── feedback/        # Feedback system
│       │   └── absence/         # Absence management
│       ├── pages/               # Main pages
│       ├── contexts/            # React context (Auth, Notifications)
│       ├── services/            # API layer
│       ├── types/               # TypeScript types
│       └── App.tsx              # Root component
│
└── README.md
```

## Design Decisions I Made

### Backend Choices

**Service Layer Pattern** - I separated business logic from controllers. This makes testing easier and keeps controllers thin.

**DTO Pattern** - Using separate DTOs instead of exposing entities directly. This gives me control over what data gets sent to the frontend and prevents over-posting attacks.

**Code-First Migrations** - All database changes are tracked in code. Makes it easy to version control schema changes.

**Automatic Seeding** - The app seeds test data on startup. No manual SQL scripts needed!

**Service-Level Filtering** - Sensitive data filtering happens in the service layer rather than the database. This gives me flexibility to change rules without touching queries.

### Frontend Choices

**Reusable Components** - I built generic components like `FormTextField`, `LoadingButton`, and `FormDatePicker` to avoid repeating code.

**Component Composition** - Complex features are built from smaller, focused components. Easier to maintain and test.

**Context API** - Kept state management simple with Context. No need for Redux complexity in this app.

**Protected Routes** - Authorization happens at the route level. Users can't access pages they shouldn't see.

**TypeScript Everywhere** - Catches bugs at compile time instead of runtime. Worth the extra typing!

### Security Stuff

- **JWT Tokens** for stateless authentication
- **BCrypt hashing** with automatic salting for passwords
- **CORS** restricted to the frontend URL only
- **Server-side authorization** - never trust the client!
- **Automatic filtering** of sensitive data based on user role

## Configuration

### Backend (appsettings.json)

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=employeemanagement;Username=postgres;Password=postgres"
  },
  "JwtSettings": {
    "SecretKey": "YourSuperSecretKeyForJWTTokenGenerationMustBeAtLeast32Characters!",
    "Issuer": "EmployeeManagementAPI",
    "Audience": "EmployeeManagementClient"
  }
}
```

### Frontend (src/services/api.ts)

```typescript
const API_BASE_URL = 'http://localhost:5000/api';
```

## What I'd Add With More Time

**Testing** - Right now there are no tests (I know, I know). Would love to add:
- Unit tests with xUnit for the backend
- Integration tests with Testcontainers
- Component tests with React Testing Library
- E2E tests with Playwright

**Cool Features** - Some ideas I had but didn't get to:
- AI-powered feedback polishing using HuggingFace (make feedback more constructive)
- Email notifications when absence requests get approved/rejected
- Performance tracking over time
- Bulk operations for managing multiple requests
- Export reports to PDF or Excel

**Performance** - For a larger scale deployment:
- Redis caching for frequently accessed data
- Pagination on the employee list (right now it loads everything)
- Lazy loading for big datasets
- Optimistic UI updates for better UX

**Security Improvements**:
- Refresh tokens (right now tokens expire but there's no refresh mechanism)
- Rate limiting to prevent abuse
- Audit logging to track who changed what
- Two-factor authentication

**DevOps**:
- Docker containers for easier deployment
- CI/CD pipeline (GitHub Actions maybe?)
- Kubernetes manifests for production
- Automated database backups

**Code Quality**:
- More comprehensive validation and error handling
- Better API documentation with request/response examples
- Code coverage reports
- Performance monitoring

## API Documentation

Once you have the backend running, check out the interactive docs at:
- **Swagger UI**: http://localhost:5000/swagger

### Main Endpoints

- `POST /api/auth/login` - Login with username or email
- `GET /api/employees` - Get employees (filtered by your role)
- `GET /api/employees/{id}` - Get a specific employee
- `PUT /api/employees/{id}` - Update employee info
- `GET /api/feedbacks/employee/{employeeId}` - Get feedback for an employee
- `POST /api/feedbacks` - Leave feedback
- `GET /api/absences` - Get absence requests
- `POST /api/absences` - Create an absence request
- `PUT /api/absences/{id}/status` - Approve/reject a request (Managers only)

## Troubleshooting

**Can't connect to the database?**
- Check if PostgreSQL is running: `sudo service postgresql status` (or `pg_ctl status` on Windows)
- Verify your connection string in `appsettings.json`
- Make sure the database exists: `psql -U postgres -l`

**Migration issues?**
If things get messy, you can reset everything:
```bash
dotnet ef database drop
dotnet ef migrations remove
dotnet ef migrations add InitialCreate
dotnet ef database update
```

**Port already in use?**
- Backend: Change the port in `Properties/launchSettings.json`
- Frontend: Update `vite.config.ts`

**Getting CORS errors?**
- Make sure the backend is running before you start the frontend
- Check that the CORS policy in `Program.cs` includes your frontend URL

## Development Mode

For development with hot reload:

**Backend:**
```bash
cd backend/EmployeeManagement
dotnet watch run
```

**Frontend:**
```bash
cd frontend
npm run dev
```

## Production Build

**Backend:**
```bash
cd backend/EmployeeManagement
dotnet publish -c Release
```

**Frontend:**
```bash
cd frontend
npm run build
```

## About This Project

This was built as a technical assessment for NEWWORK. Had fun working on it!

---

Built with ASP.NET Core, React, TypeScript, and Material-UI
