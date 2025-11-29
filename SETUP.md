# Quick Setup Guide

## ⚡ Quick Start

### 1. Prerequisites Check
Ensure you have installed:
- [ ] .NET 8.0 SDK
- [ ] Node.js 18+ and npm
- [ ] PostgreSQL 14+

### 2. Database Setup (2 minutes)
```bash
# Start PostgreSQL (if not running)
sudo service postgresql start

# Create database
psql -U postgres -c "CREATE DATABASE employeemanagement;"
```

### 3. Backend Setup (3 minutes)
```bash
cd backend/EmployeeManagement

# Restore packages
dotnet restore

# Apply migrations (creates tables and seeds data)
dotnet ef database update

# Run the API
dotnet run
```

Backend will start at: **http://localhost:5000**  
Swagger UI: **http://localhost:5000/swagger**

### 4. Frontend Setup (2 minutes)
Open a new terminal:

```bash
cd frontend

# Install dependencies (if not already done)
npm install

# Start development server
npm run dev
```

Frontend will start at: **http://localhost:3000**

### 5. Login and Test
Open http://localhost:3000 in your browser

**Test Accounts:**
- Manager: `manager` / `Password123!`
- Employee: `employee1` / `Password123!`
- CoWorker: `coworker` / `Password123!`

## ✅ What to Test

1. **Manager Role:**
   - Login as `manager`
   - View all employees
   - Click any employee → see ALL fields including salary, phone, address
   - Edit an employee's profile
   - View absence requests
   - Approve/reject a pending absence request

2. **Employee Role:**
   - Login as `employee1`
   - View your profile → see all your sensitive data
   - Edit your profile
   - Click on another employee → sensitive fields (salary, phone, address, DOB) should be HIDDEN
   - Click "New Request" to request an absence
   - See your pending absence request

3. **CoWorker Role:**
   - Login as `coworker`
   - View employee profiles → sensitive fields HIDDEN
   - Leave feedback on an employee
   - Cannot edit profiles

## 🔍 Key Features to Verify

- ✅ Role-based data filtering (sensitive data hidden from CoWorkers)
- ✅ Managers can edit any profile
- ✅ Employees can only edit their own profile
- ✅ Absence request workflow (request → manager approval)
- ✅ Feedback system working
- ✅ Clean, responsive UI with Material-UI
- ✅ JWT authentication working

## 🐛 Troubleshooting

**Backend won't start?**
```bash
# Check if PostgreSQL is running
sudo service postgresql status

# If migrations fail
dotnet ef database drop --force
dotnet ef database update
```

**Frontend won't start?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**CORS errors?**
- Ensure backend is running BEFORE starting frontend
- Backend must be on port 5000, frontend on port 3000

## 📝 Notes

- Backend uses Entity Framework Code-First migrations
- Database is automatically seeded with 4 test users
- All passwords are hashed with BCrypt
- JWT tokens expire after 7 days
- CORS is configured for localhost:3000

---

**Need help?** Check the main README.md for detailed documentation.
