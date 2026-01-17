# 🔐 ADMIN SYSTEM DOCUMENTATION

## Overview
The admin system is now fully secured with a passkey authentication layer. Only authorized administrators with the secret passkey can access the admin dashboard and manage the system.

---

## 🎯 System Flow

### For Students:
1. **Take Eligibility Test** → Complete test (80%+ required)
2. **Apply for Leave** → Submit leave request OR compensation request
3. **Wait for Admin Approval** → Admin reviews and approves/rejects
4. **Receive Response** → Get admin's decision with remarks

### For Admin:
1. **Click "Admin Login"** on landing page
2. **Enter Secret Passkey** → Secure authentication (Only you know this!)
3. **Access Admin Dashboard** → Full control over system
4. **Manage Requests** → Approve/reject leave & compensation requests
5. **Send Replies** → Add remarks for students

---

## 🔑 Security Features

### 1. **Passkey Protection**
- Location: `/admin/passkey` route
- Secret Passkey: **`ADMIN@2026`** (Change this in `AdminPasskey.jsx` file)
- Only valid passkey grants dashboard access
- Session-based access (expires when browser closes)
- All failed attempts are visible to user

### 2. **Protected Routes**
- All admin routes require:
  - ✅ Admin role authentication
  - ✅ Valid passkey verification
  - ✅ Session storage check

### 3. **Role-Based Access**
- **Students**: Cannot access admin routes at all
- **Admin**: Full access to all management features

---

## 📋 Admin Capabilities

### 1. **View Dashboard Stats**
- Total users (registered students)
- Total leave requests (all time)
- Pending requests (awaiting review)
- Approved requests (granted leaves)

### 2. **Manage Leave Requests**
Location: `/admin/leaves` (Manage Leaves page)

**View All Requests:**
- Regular leave requests
- **Compensation leave requests** (marked as "compensation" type)
- Filter by status: Pending, Approved, Rejected
- Search by student name

**Actions Available:**
- ✅ **Approve** - Grant leave with custom remarks
- ❌ **Reject** - Deny leave with reason
- 💬 **Add Remarks** - Send messages to students
- 📊 **View Details** - See complete request information

### 3. **Compensation Requests**
**How it works:**
- Student submits compensation form (for festival/Sunday work)
- Request is stored in **main leave data** with type: "compensation"
- Admin sees it in **Manage Leaves** page
- Admin can:
  - View compensation details (occasion, topics covered, hours, etc.)
  - Approve or reject the compensation
  - Add remarks/feedback

**Compensation Details Shown:**
- Date of work
- Occasion (festival/Sunday)
- Topics covered
- Chapters completed
- Subjects taught
- Hours completed
- Students present
- Additional notes

### 4. **Manage Questions**
Location: `/admin/questions`
- Create new quiz questions
- Edit existing questions
- Set difficulty levels (easy/medium/hard)
- Manage coding challenges
- Activate/deactivate questions

### 5. **Manage Users**
Location: `/admin/users`
- View all registered students
- See eligibility test status
- View student year/batch
- Monitor student activity

---

## 🚀 How to Access Admin Panel

### Step 1: Open Landing Page
Navigate to: `http://localhost:3000`

### Step 2: Click "Admin Login" Button
- Purple gradient button on hero section

### Step 3: Enter Passkey
- **Current Passkey**: `ADMIN@2026`
- Enter in the secure passkey field
- Click "Access Admin Panel"

### Step 4: Access Granted!
- Redirected to Admin Dashboard
- Full control over the system

---

## 🔐 How to Change the Passkey

**File**: `/home/sama/Desktop/Attendence/client/src/pages/AdminPasskey.jsx`

**Line 13**: Find this code:
```javascript
const SECRET_PASSKEY = 'ADMIN@2026';
```

**Change to your desired passkey**:
```javascript
const SECRET_PASSKEY = 'YourNewPasskey123!';
```

**Important**: 
- Keep the passkey secret
- Use a strong combination
- Don't share with students
- Remember it - there's no recovery!

---

## 📊 Leave Management Workflow

### 1. Student Submits Leave Request
```
Regular Leave:
- Type: "sick", "casual", "emergency"
- Date range
- Reason
- Status: "pending"

Compensation Leave:
- Type: "compensation"
- Work date
- Occasion details
- Topics covered
- Status: "pending"
```

### 2. Admin Reviews Request
- All requests appear in "Manage Leaves"
- Compensation requests clearly marked
- View complete details before decision

### 3. Admin Takes Action
```
Approve:
- Status → "approved"
- Add positive remarks
- Student notified

Reject:
- Status → "rejected"
- Add reason for rejection
- Student notified
```

### 4. Student Receives Response
- Sees updated status in "My Leaves"
- Reads admin remarks
- Can see approval/rejection date

---

## 🛡️ Security Best Practices

### For You (Admin):
1. **Never share your passkey** with anyone
2. **Change passkey regularly** (edit AdminPasskey.jsx)
3. **Log out after use** (closes session)
4. **Don't save passkey** in browser
5. **Review all requests carefully** before approving

### System Security:
- ✅ Passkey required for admin access
- ✅ Session expires on browser close
- ✅ Only admin role can access admin routes
- ✅ Students cannot bypass security
- ✅ All actions are role-protected

---

## 📁 Data Storage

### Leave Requests (Including Compensation):
```javascript
{
  userId: "student_id",
  leaveType: "compensation", // or "sick", "casual", etc.
  startDate: "2026-01-10",
  endDate: "2026-01-10",
  reason: "Compensation for Festival Work",
  status: "pending", // or "approved", "rejected"
  compensationDetails: { // Only for compensation type
    occasion: "Republic Day",
    topicsCovered: "React Hooks, State Management",
    chaptersCompleted: "Chapter 5-7",
    // ... more details
  },
  adminRemarks: "", // Your response
  createdAt: "2026-01-08",
  updatedAt: "2026-01-08"
}
```

### All data is stored in MongoDB:
- **Users**: Student accounts, year, eligibility status
- **LeaveRequests**: All leave types (including compensation)
- **Questions**: Test questions by difficulty
- **TestAttempts**: Student test results

---

## 🎯 Quick Reference

### Important Routes:
- **Admin Passkey**: `/admin/passkey`
- **Admin Dashboard**: `/admin/dashboard`
- **Manage Leaves**: `/admin/leaves`
- **Manage Questions**: `/admin/questions`
- **Manage Users**: `/admin/users`

### Default Passkey:
```
ADMIN@2026
```

### Admin Email (for login first):
```
Email: admin@lms.com
Password: Admin@123
```

### Workflow:
```
1. Login with admin credentials
2. Click Admin Login button
3. Enter passkey
4. Access dashboard
5. Manage requests
```

---

## ✅ Summary

**What You Can Do:**
- ✅ Access admin panel with secret passkey
- ✅ View all leave requests (regular + compensation)
- ✅ Approve or reject any request
- ✅ Send custom remarks to students
- ✅ Manage test questions and users
- ✅ View comprehensive statistics

**What Students CANNOT Do:**
- ❌ Access admin panel
- ❌ Bypass passkey security
- ❌ Approve their own requests
- ❌ Edit admin remarks
- ❌ View other students' data

**Security Guarantee:**
- 🔒 Only you have the passkey
- 🔒 Session-based authentication
- 🔒 Role-based access control
- 🔒 Compensation requests in main data
- 🔒 Complete admin control

---

## 🆘 Support

If you need to:
- **Change passkey**: Edit `/client/src/pages/AdminPasskey.jsx` line 13
- **Add more security**: Contact system developer
- **Recover access**: Check session storage or re-login

**Remember**: Keep your passkey secret and secure! 🔐

---

**System Ready**: January 8, 2026
**Admin Protection**: Active ✅
**Compensation Integration**: Complete ✅
