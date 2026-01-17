# Advanced Test-Based Leave Management System

A comprehensive, production-ready leave management system built with the MERN stack (MongoDB, Express.js, React.js, Node.js) where students must pass an automatically generated academic test before their leave is approved.

## 🌟 Features

### Core Functionality
- **Test-Based Leave Approval**: Students must pass an automated test (MCQs + Coding questions) before leave approval
- **Secure Authentication**: JWT-based authentication with bcrypt password hashing
- **Role-Based Access Control**: Separate dashboards and permissions for students and admins
- **Automated Test Generation**: Randomized questions from a question bank
- **Real-Time Test Evaluation**: Instant scoring with automated pass/fail determination
- **Comprehensive Leave Management**: Create, track, and manage leave requests with full history

### Student Features
- Register and login with secure authentication
- Apply for leave with detailed information
- Attempt automatically generated tests with timer
- View test results and scores
- Track leave request status (Pending, Approved, Rejected, Retest)
- View leave history and statistics
- Update profile information

### Admin Features
- Dashboard with analytics and statistics
- Manage all leave requests with approval/rejection workflow
- Create and manage question bank (MCQ and Coding questions)
- Monitor test performance across all students
- User management (activate/deactivate, update details)
- View comprehensive reports and trends
- Bulk question upload

### Technical Features
- Clean MVC architecture
- RESTful API design
- Input validation on both frontend and backend
- Error handling and logging
- Pagination for large datasets
- Responsive design (mobile, tablet, desktop)
- Modern UI with gradients inspired by the reference design
- Loading states and error messages
- Secure API routes with middleware
- Query optimization and indexing

## 🎨 UI Design

The application features a modern, clean design with:
- Blue gradient theme matching the reference images
- Responsive layout that works on all devices
- Smooth animations and transitions
- Intuitive navigation and user experience
- Professional dashboards with charts and statistics
- Card-based layouts for better organization

## 🚀 Technologies Used

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: Database
- **Mongoose**: ODM for MongoDB
- **JWT**: Authentication
- **bcryptjs**: Password hashing
- **express-validator**: Input validation
- **helmet**: Security headers
- **cors**: Cross-origin resource sharing
- **morgan**: HTTP request logger

### Frontend
- **React 18**: UI library
- **Vite**: Build tool
- **React Router DOM**: Routing
- **Tailwind CSS**: Styling
- **Axios**: HTTP client
- **react-hot-toast**: Notifications
- **lucide-react**: Icons
- **recharts**: Data visualization
- **date-fns**: Date formatting

## 📋 Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v18 or higher)
- **MongoDB** (v6 or higher) - Local installation or MongoDB Atlas account
- **npm** or **yarn**

## 🛠️ Installation

### 1. Clone the repository

```bash
cd /home/sama/Desktop/Attendence
```

### 2. Install Backend Dependencies

```bash
npm install
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
cd ..
```

### 4. Environment Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Update the `.env` file with your configuration:

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database Configuration - Local MongoDB
MONGODB_URI=mongodb://localhost:27017/leave_management_system

# OR MongoDB Atlas (recommended for production)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/leave_management_system

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_make_it_long_and_random
JWT_EXPIRE=7d

# Test Configuration
TEST_DURATION_MINUTES=30
PASSING_SCORE_PERCENTAGE=70
RETEST_SCORE_PERCENTAGE=50

# Client URL
CLIENT_URL=http://localhost:3000

# Admin Default Credentials
ADMIN_EMAIL=admin@lms.com
ADMIN_PASSWORD=Admin@123
```

### 5. Seed the Database

This will create sample data including admin user, student user, and question bank:

```bash
node seeder.js
```

**Default Credentials Created:**
- **Admin**: admin@lms.com / Admin@123
- **Student**: student@test.com / Student@123

## 🏃 Running the Application

### Development Mode (Recommended)

Run both backend and frontend concurrently:

```bash
# Make sure you're in the root directory
npm run dev:full
```

Or run them separately:

```bash
# Terminal 1 - Backend
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **API Health Check**: http://localhost:5000/api/health

## 📁 Project Structure

```
Attendence/
├── client/                      # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ...
│   │   ├── context/           # React context
│   │   │   └── AuthContext.jsx
│   │   ├── pages/             # Page components
│   │   │   ├── LandingPage.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── StudentDashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── ...
│   │   ├── services/          # API services
│   │   │   ├── authService.js
│   │   │   ├── leaveService.js
│   │   │   ├── testService.js
│   │   │   └── ...
│   │   ├── utils/             # Utility functions
│   │   │   └── api.js
│   │   ├── App.jsx            # Main app component
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Global styles
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── controllers/                # Request handlers
│   ├── authController.js
│   ├── leaveController.js
│   ├── testController.js
│   ├── questionController.js
│   └── adminController.js
├── models/                     # Database models
│   ├── User.js
│   ├── LeaveRequest.js
│   ├── Question.js
│   └── TestAttempt.js
├── routes/                     # API routes
│   ├── authRoutes.js
│   ├── leaveRoutes.js
│   ├── testRoutes.js
│   ├── questionRoutes.js
│   ├── adminRoutes.js
│   └── userRoutes.js
├── middleware/                 # Custom middleware
│   ├── auth.js                # Authentication & authorization
│   ├── errorHandler.js        # Error handling
│   └── validation.js          # Input validation
├── utils/                      # Utility functions
│   └── jwt.js                 # JWT utilities
├── server.js                   # Entry point
├── seeder.js                   # Database seeder
├── package.json
└── .env                        # Environment variables
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Leave Management
- `POST /api/leaves` - Create leave request (Student)
- `GET /api/leaves/my-leaves` - Get my leave requests (Student)
- `GET /api/leaves` - Get all leave requests (Admin)
- `GET /api/leaves/:id` - Get single leave request
- `PUT /api/leaves/:id/status` - Update leave status (Admin)
- `DELETE /api/leaves/:id` - Delete leave request (Student)
- `GET /api/leaves/stats/summary` - Get leave statistics

### Test Management
- `POST /api/tests/generate/:leaveId` - Generate test (Student)
- `GET /api/tests/:id` - Get test attempt
- `PUT /api/tests/:id/answer/:questionIndex` - Submit answer (Student)
- `POST /api/tests/:id/submit` - Submit test (Student)
- `GET /api/tests` - Get all test attempts (Admin)
- `GET /api/tests/stats/summary` - Get test statistics (Admin)

### Question Management
- `POST /api/questions` - Create question (Admin)
- `POST /api/questions/bulk` - Bulk create questions (Admin)
- `GET /api/questions` - Get all questions (Admin)
- `GET /api/questions/:id` - Get single question (Admin)
- `PUT /api/questions/:id` - Update question (Admin)
- `DELETE /api/questions/:id` - Delete question (Admin)
- `PUT /api/questions/:id/toggle-active` - Toggle question status (Admin)
- `GET /api/questions/stats/summary` - Get question statistics (Admin)

### Admin
- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user
- `PUT /api/admin/users/:id/toggle-active` - Toggle user status

## 🧪 Testing the Application

### Test Flow (Student)
1. Register/Login as student
2. Navigate to "Apply Leave"
3. Fill out leave application form
4. Submit application
5. System generates automatic test
6. Attempt test (30 minutes timer)
7. Submit test
8. View results immediately
9. Leave approved/rejected based on score

### Test Flow (Admin)
1. Login as admin
2. View dashboard with statistics
3. Manage leave requests
4. Create/manage questions
5. Monitor test performance
6. Manage users

## 🔧 Configuration

### Test Scoring Rules
- **Passing Score**: 70% or higher → Leave Approved
- **Retest Score**: 50-69% → Retest Required
- **Failing Score**: Below 50% → Leave Rejected

These can be configured in the `.env` file:
```env
PASSING_SCORE_PERCENTAGE=70
RETEST_SCORE_PERCENTAGE=50
```

### Test Configuration
- **Duration**: 30 minutes (configurable via `TEST_DURATION_MINUTES`)
- **Question Mix**: 8 MCQ + 2 Coding questions
- **Randomized**: Questions are randomly selected from active question pool

## 🚢 Deployment

### Backend Deployment (Render/Railway/Heroku)

1. Create a new web service
2. Connect your GitHub repository
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)

1. Navigate to client directory
2. Build the application:
   ```bash
   npm run build
   ```
3. Deploy the `dist` folder to Vercel/Netlify
4. Update `VITE_API_URL` to your backend URL

### MongoDB Atlas (Recommended for Production)

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env`

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected routes with role-based access control
- Input validation and sanitization
- Rate limiting
- Helmet security headers
- CORS configuration
- SQL injection prevention (MongoDB)
- XSS protection

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or check Atlas connection string
- Verify network access in MongoDB Atlas

### Port Already in Use
- Change PORT in `.env` file
- Kill process using the port: `lsof -ti:5000 | xargs kill`

### Module Not Found
- Delete `node_modules` and reinstall:
  ```bash
  rm -rf node_modules
  npm install
  ```

## 📝 Future Enhancements

- Email notifications for leave status
- File upload for leave documents
- Advanced coding question evaluation with test case execution
- Mobile application
- Real-time chat support
- Calendar view for leaves
- Export reports to PDF/Excel
- Multi-language support
- Two-factor authentication
- Leave balance tracking

## 👥 Credits

Built with ❤️ using modern web technologies

## 📄 License

MIT License - Feel free to use this project for learning and development purposes.

## 📞 Support

For issues and questions, please open an issue on GitHub or contact support.

---

**Note**: This is a demo application. For production use, ensure proper security audits, testing, and compliance with data protection regulations.
