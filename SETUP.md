# Complete Setup Guide for Leave Management System

## Quick Start (5 Minutes Setup)

### Step 1: Install Backend Dependencies
```bash
cd /home/sama/Desktop/Attendence
npm install
```

### Step 2: Install Frontend Dependencies
```bash
cd client
npm install
cd ..
```

### Step 3: Setup Environment Variables
```bash
# Copy the example env file
cp .env.example .env
```

The default .env is already configured for local development!

### Step 4: Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# If not running, start it
sudo systemctl start mongod
```

### Step 5: Seed the Database
```bash
# This creates admin, student users and sample questions
node seeder.js
```

### Step 6: Run the Application
```bash
# Option 1: Run both frontend and backend together (RECOMMENDED)
npm run dev:full

# Option 2: Run separately
# Terminal 1 - Backend
npm run dev

# Terminal 2 - Frontend
cd client && npm run dev
```

### Step 7: Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## Default Login Credentials

### Admin Account
- Email: `admin@lms.com`
- Password: `Admin@123`

### Student Account
- Email: `student@test.com`
- Password: `Student@123`

## Project Structure Overview

```
Attendence/
├── Backend (Node.js/Express)
│   ├── controllers/      ✅ Request handlers
│   ├── models/          ✅ MongoDB schemas
│   ├── routes/          ✅ API endpoints
│   ├── middleware/      ✅ Auth, validation, errors
│   ├── utils/           ✅ Helper functions
│   ├── server.js        ✅ Entry point
│   └── seeder.js        ✅ Database seeder
│
└── client/ (React/Vite)
    ├── src/
    │   ├── components/  ✅ Reusable UI components
    │   ├── pages/       ✅ All page components
    │   ├── services/    ✅ API service layer
    │   ├── context/     ✅ React context (Auth)
    │   ├── utils/       ✅ Utilities
    │   └── App.jsx      ✅ Main app component
    └── package.json     ✅ Dependencies
```

## Features Implemented

### ✅ Core Features
- JWT Authentication with bcrypt
- Role-based access (Student/Admin)
- Leave application system
- Automated test generation
- Test evaluation (MCQ + Coding)
- Score-based approval system
- Complete CRUD operations

### ✅ Student Features
- Register/Login
- Apply for leave
- Take automated tests
- View test results
- Track leave status
- Update profile

### ✅ Admin Features
- Dashboard with statistics
- Manage leave requests
- Approve/Reject leaves
- Manage question bank
- User management
- View all test attempts

### ✅ Technical Features
- Clean MVC architecture
- RESTful API design
- Input validation
- Error handling
- Pagination
- Responsive UI
- Blue gradient design (matching reference)
- Loading states
- Toast notifications

## Testing the System

### Test the Complete Flow:

1. **Register as Student**
   - Go to http://localhost:3000
   - Click "Register"
   - Fill in details
   - Login

2. **Apply for Leave**
   - Navigate to "Apply Leave"
   - Fill the form
   - Submit application

3. **System Generates Test**
   - Automatically creates test with 10 questions
   - 8 MCQ + 2 Coding questions
   - 30-minute timer

4. **Take Test**
   - Answer all questions
   - Submit test

5. **View Results**
   - Instant evaluation
   - Score calculation
   - Approval/Rejection/Retest decision

6. **Admin Review**
   - Login as admin
   - View all leave requests
   - See test results
   - Approve/Reject manually if needed

## Scoring System

- **70% or above**: ✅ Leave Approved
- **50-69%**: ⚠️ Retest Required
- **Below 50%**: ❌ Leave Rejected

## API Endpoints Summary

### Authentication
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Leaves
- `POST /api/leaves` - Create leave
- `GET /api/leaves/my-leaves` - My leaves
- `GET /api/leaves` - All leaves (Admin)
- `PUT /api/leaves/:id/status` - Update status (Admin)

### Tests
- `POST /api/tests/generate/:leaveId` - Generate test
- `GET /api/tests/:id` - Get test
- `PUT /api/tests/:id/answer/:questionIndex` - Submit answer
- `POST /api/tests/:id/submit` - Submit test

### Questions (Admin)
- `POST /api/questions` - Create question
- `GET /api/questions` - Get all questions
- `PUT /api/questions/:id` - Update question
- `DELETE /api/questions/:id` - Delete question

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/users` - All users
- `PUT /api/admin/users/:id` - Update user

## Troubleshooting

### Issue: MongoDB Connection Failed
**Solution:**
```bash
# Start MongoDB
sudo systemctl start mongod

# Or use MongoDB Atlas
# Update MONGODB_URI in .env with Atlas connection string
```

### Issue: Port 5000 already in use
**Solution:**
```bash
# Find and kill process
lsof -ti:5000 | xargs kill

# Or change port in .env
PORT=5001
```

### Issue: Module not found
**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

cd client
rm -rf node_modules package-lock.json
npm install
```

### Issue: Frontend can't connect to backend
**Solution:**
- Check backend is running on port 5000
- Check `VITE_API_URL` in `client/.env`
- Clear browser cache

## Database Structure

### Collections Created:
1. **users** - Student and admin accounts
2. **leaverequests** - All leave applications
3. **questions** - Question bank (MCQ + Coding)
4. **testattempts** - Test submissions and results

## Next Steps to Enhance

After the basic system is running, you can:

1. **Expand Test Page** - Add timer, question navigation
2. **Enhanced Admin Dashboard** - Add charts, analytics
3. **My Leaves Page** - Complete table with all details
4. **Question Management** - Full CRUD interface
5. **User Management** - Complete admin panel
6. **Email Notifications** - For leave status updates
7. **File Uploads** - For leave documents
8. **Advanced Coding Evaluation** - Integrate code execution APIs

## Production Deployment

### Backend (Render/Railway/Heroku)
1. Push to GitHub
2. Connect repository
3. Set environment variables
4. Deploy

### Frontend (Vercel)
1. `cd client && npm run build`
2. Deploy `dist` folder
3. Set `VITE_API_URL` to backend URL

### Database (MongoDB Atlas)
1. Create cluster
2. Get connection string
3. Update `MONGODB_URI`

## Support

For issues:
1. Check all dependencies are installed
2. Verify MongoDB is running
3. Check environment variables
4. Review browser console for errors
5. Check backend terminal for API errors

---

**Your system is ready! Run `npm run dev:full` and access http://localhost:3000**

Good luck! 🚀
