# Employee Management System

A full-stack web application for managing employee profiles, feedback, and absence requests with role-based access control.

## 🏗️ Architecture Overview

This application follows a clean, modular architecture:

### Backend (ASP.NET Core)
- **API-First Design**: RESTful API with OpenAPI/Swagger documentation
- **Clean Architecture**: Separation of concerns with Models, DTOs, Services, and Controllers
- **Entity Framework Code-First**: PostgreSQL database with automated migrations
- **JWT Authentication**: Secure token-based authentication
- **Role-Based Authorization**: Three roles with different permissions (Manager, Employee, CoWorker)

### Frontend (React TypeScript + Material-UI)
- **Component-Based Architecture**: Reusable, generic components following DRY principles
- **Type Safety**: Full TypeScript implementation
- **Modern UI**: Material-UI component library
- **Context API**: Global state management for authentication
- **Protected Routes**: Route-level authorization

### Tech Stack

**Backend:**
- ASP.NET Core 8.0
- Entity Framework Core
- PostgreSQL
- JWT Bearer Authentication
- BCrypt for password hashing

**Frontend:**
- React 18+ with TypeScript
- Material-UI (MUI)
- React Router v6
- Axios for HTTP requests
- Vite build tool

## 📋 Features

### Role-Based Access Control

1. **Manager**
   - View all employee profiles with full access to sensitive data
   - Edit any employee profile
   - View and manage all absence requests (approve/reject)
   - Leave feedback on employee profiles

2. **Employee**
   - View own profile with full access to sensitive data
   - Edit own profile
   - View other employees' non-sensitive data
   - Request absences
   - View own absence requests

3. **CoWorker**
   - View employee profiles (non-sensitive data only)
   - Leave feedback on colleague profiles
   - No access to sensitive data (salary, address, phone, date of birth)

### Core Functionality

- **Employee Profiles**: View and edit employee information
- **Sensitive Data Protection**: Automatic filtering based on user role
- **Feedback System**: Colleagues can leave feedback on employee profiles
- **Absence Management**: Request absences and manager approval workflow
- **Secure Authentication**: JWT-based authentication with protected routes

## 🚀 Getting Started

### Prerequisites

- **.NET 8.0 SDK** - [Download](https://dotnet.microsoft.com/download/dotnet/8.0)
- **Node.js 18+** and **npm** - [Download](https://nodejs.org/)
- **PostgreSQL 14+** - [Download](https://www.postgresql.org/download/)

### Database Setup

1. **Install PostgreSQL** if not already installed

2. **Create the database:**
   \`\`\`bash
   # Connect to PostgreSQL
   psql -U postgres

   # Create database
   CREATE DATABASE employeemanagement;
   \`\`\`

3. **Update connection string** (if needed):
   - Edit \`backend/EmployeeManagement/appsettings.json\`
   - Update the \`DefaultConnection\` string with your PostgreSQL credentials
   - Default: \`Host=localhost;Port=5432;Database=employeemanagement;Username=postgres;Password=postgres\`

### Backend Setup

1. **Navigate to backend directory:**
   \`\`\`bash
   cd backend/EmployeeManagement
   \`\`\`

2. **Restore NuGet packages:**
   \`\`\`bash
   dotnet restore
   \`\`\`

3. **Apply database migrations:**
   \`\`\`bash
   dotnet ef database update
   \`\`\`

   If \`dotnet ef\` is not installed:
   \`\`\`bash
   dotnet tool install --global dotnet-ef
   \`\`\`

4. **Run the backend:**
   \`\`\`bash
   dotnet run
   \`\`\`

   The API will be available at \`http://localhost:5000\`
   Swagger UI: \`http://localhost:5000/swagger\`

### Frontend Setup

1. **Navigate to frontend directory:**
   \`\`\`bash
   cd frontend
   \`\`\`

2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run the development server:**
   \`\`\`bash
   npm run dev
   \`\`\`

   The application will be available at \`http://localhost:3000\`

## 👥 Test Accounts

The database is automatically seeded with test accounts:

| Role      | Username  | Password      | Description                    |
|-----------|-----------|---------------|--------------------------------|
| Manager   | manager   | Password123!  | Full access to all features    |
| Employee  | employee1 | Password123!  | Can manage own profile         |
| Employee  | employee2 | Password123!  | Can manage own profile         |
| CoWorker  | coworker  | Password123!  | Limited access, can give feedback |

## 🧪 Testing the Application

### Test Scenarios

1. **Manager Role:**
   - Login as \`manager\` / \`Password123!\`
   - View all employees on the dashboard
   - Click on any employee to see full profile (including sensitive data)
   - Edit any employee's information
   - View all absence requests
   - Approve or reject pending absence requests

2. **Employee Role:**
   - Login as \`employee1\` / \`Password123!\`
   - View your own profile with sensitive data
   - Edit your own profile
   - Click on other employees - sensitive data should be hidden
   - Request a new absence (click "New Request")
   - View your absence request status

3. **CoWorker Role:**
   - Login as \`coworker\` / \`Password123!\`
   - View employee profiles - sensitive fields (salary, address, phone, DOB) should be hidden
   - Leave feedback on any employee profile
   - Cannot edit any profiles

### Verifying Role-Based Access

**Sensitive Data Test:**
- Login as \`coworker\`
- View any employee profile
- Verify that Phone, Address, Salary, and Date of Birth are NOT visible
- Login as \`manager\` or the employee themselves
- Verify that all fields ARE visible

**Absence Workflow Test:**
- Login as \`employee1\`
- Navigate to your profile
- Click "New Request" and submit an absence request
- Logout and login as \`manager\`
- View absence requests and approve/reject the request
- Login back as \`employee1\`
- Verify the request status changed

## 📁 Project Structure

\`\`\`
├── backend/
│   └── EmployeeManagement/
│       ├── Controllers/          # API endpoints
│       ├── Models/               # Entity models
│       ├── DTOs/                 # Data transfer objects
│       ├── Services/             # Business logic
│       ├── Data/                 # DbContext and database
│       ├── Helpers/              # JWT helper
│       └── Program.cs            # Application entry point
│
├── frontend/
│   └── src/
│       ├── components/           # Reusable components
│       │   ├── common/          # Generic UI components
│       │   ├── employee/        # Employee-related components
│       │   ├── feedback/        # Feedback components
│       │   └── absence/         # Absence request components
│       ├── pages/               # Page components
│       ├── contexts/            # React contexts (Auth)
│       ├── services/            # API service layer
│       ├── types/               # TypeScript interfaces
│       └── App.tsx              # Main app component
│
└── README.md
\`\`\`

## 🏛️ Architecture Decisions

### Backend Design Choices

1. **Service Layer Pattern**: Business logic separated from controllers for better testability and maintainability

2. **DTO Pattern**: Separate DTOs from entities to control data exposure and prevent over-posting

3. **Code-First Migrations**: Entity Framework migrations for version-controlled database schema

4. **Seed Data**: Automatic database seeding on application start for easy testing

5. **Role-Based Filtering**: Sensitive data filtering happens at the service layer, not the database level, for flexibility

### Frontend Design Choices

1. **Reusable Components**: Generic components (FormTextField, LoadingButton, PageCard) to avoid code duplication

2. **Component Composition**: Complex features built from smaller, focused components

3. **Context API**: Lightweight state management for authentication (avoiding unnecessary complexity)

4. **Protected Routes**: Route-level authorization for security

5. **Type Safety**: Full TypeScript usage to catch errors at compile time

### Security Considerations

1. **JWT Tokens**: Secure, stateless authentication
2. **Password Hashing**: BCrypt with automatic salting
3. **CORS Configuration**: Restricted to frontend origin
4. **Authorization Middleware**: Server-side enforcement of role permissions
5. **No Sensitive Data Exposure**: CoWorkers cannot access sensitive fields

## 🔧 Configuration

### Backend Configuration (appsettings.json)

\`\`\`json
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
\`\`\`

### Frontend Configuration (src/services/api.ts)

\`\`\`typescript
const API_BASE_URL = 'http://localhost:5000/api';
\`\`\`

## 🚧 Future Improvements

With more time, I would implement:

1. **Testing**
   - Unit tests for services and controllers (xUnit)
   - Integration tests with Testcontainers
   - Frontend component tests with React Testing Library
   - E2E tests with Playwright

2. **Enhanced Features**
   - AI-powered feedback polishing using HuggingFace models
   - Email notifications for absence approvals
   - Employee performance tracking
   - Bulk absence request management
   - Export data to PDF/Excel

3. **Performance Optimizations**
   - Redis caching for frequently accessed data
   - Pagination for employee lists
   - Lazy loading for large datasets
   - Optimistic UI updates

4. **Security Enhancements**
   - Refresh token implementation
   - Rate limiting
   - Audit logging
   - Two-factor authentication

5. **DevOps**
   - Docker containerization
   - CI/CD pipeline
   - Kubernetes deployment
   - Automated database backups

6. **Code Quality**
   - Additional validation and error handling
   - Comprehensive API documentation with examples
   - Code coverage reports
   - Performance monitoring

## 📝 API Documentation

Once the backend is running, access the interactive API documentation at:
- **Swagger UI**: http://localhost:5000/swagger

### Key Endpoints

- \`POST /api/auth/login\` - User authentication
- \`GET /api/employees\` - Get all employees
- \`GET /api/employees/{id}\` - Get employee by ID
- \`PUT /api/employees/{id}\` - Update employee
- \`GET /api/feedbacks/employee/{employeeId}\` - Get employee feedback
- \`POST /api/feedbacks\` - Create feedback
- \`GET /api/absences\` - Get absence requests
- \`POST /api/absences\` - Create absence request
- \`PUT /api/absences/{id}/status\` - Update absence status (Manager only)

## 🐛 Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running: \`sudo service postgresql status\`
- Check connection string in appsettings.json
- Verify database exists: \`psql -U postgres -l\`

### Migration Issues
\`\`\`bash
# Reset migrations if needed
dotnet ef database drop
dotnet ef migrations remove
dotnet ef migrations add InitialCreate
dotnet ef database update
\`\`\`

### Port Already in Use
- Backend: Change port in \`Properties/launchSettings.json\`
- Frontend: Change port in \`vite.config.ts\`

### CORS Errors
- Ensure backend is running before frontend
- Check CORS policy in \`Program.cs\` matches frontend URL

## 👨‍💻 Development

### Running in Development Mode

**Backend:**
\`\`\`bash
cd backend/EmployeeManagement
dotnet watch run
\`\`\`

**Frontend:**
\`\`\`bash
cd frontend
npm run dev
\`\`\`

### Building for Production

**Backend:**
\`\`\`bash
cd backend/EmployeeManagement
dotnet publish -c Release
\`\`\`

**Frontend:**
\`\`\`bash
cd frontend
npm run build
\`\`\`

## 📄 License

This project is created as a technical assessment for NEWWORK.

---

**Built with ❤️ using ASP.NET Core, React, TypeScript, and Material-UI**
