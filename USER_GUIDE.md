# 📘 Leave Management System - Complete User Guide

## 🎯 Quick Start Guide

### For Students

#### Step 1: Register Your Account
1. Open the application at `http://localhost:3001`
2. Click on **"Get Started"** or **"Register"**
3. Fill in your details:
   - Full Name
   - Email Address
   - Password (min 6 characters)
   - Roll Number
   - Department
   - Year
   - Phone Number
4. Click **"Create Account"**
5. You'll be automatically logged in

#### Step 2: Login
1. Go to the Login page
2. Enter your email and password
3. Click **"Sign In"**
4. You'll be redirected to your dashboard

**Demo Credentials:**
```
Email: student@test.com
Password: Student@123
```

#### Step 3: Apply for Leave
1. From your dashboard, click **"Apply for Leave"**
2. Fill in the leave application form:
   - **Leave Type**: Select from dropdown
     - Sick Leave
     - Casual Leave
     - Emergency Leave
     - Medical Leave
     - Other
   - **Start Date**: Pick from calendar
   - **End Date**: Pick from calendar
   - **Reason**: Write a detailed explanation (50-500 characters)
3. Read the important notice about test requirements
4. Click **"Submit Application"**
5. Your status will change to **"Test Required"**

#### Step 4: Take the Test
1. Navigate to **"My Leaves"**
2. Find your application with **"Test Required"** status
3. Click **"Take Test"** button
4. You'll see:
   - **30-minute countdown timer**
   - **10 questions total**:
     - 8 Multiple Choice Questions (MCQs)
     - 2 Coding Questions
5. Answer each question carefully
6. Click **"Submit Test"** or wait for auto-submit

#### Step 5: View Results
1. After submission, you'll see your score immediately
2. Results are categorized as:
   - **≥70% Score** → ✅ APPROVED (Leave granted!)
   - **50-69% Score** → 🔄 RETEST (One more chance)
   - **<50% Score** → ❌ REJECTED (Application denied)

#### Step 6: Track Your Leaves
1. Go to **"My Leaves"** from the dashboard
2. View all your applications with:
   - Status badges
   - Test scores
   - Approval dates
   - Details

---

### For Administrators

#### Admin Login
```
Email: admin@lms.com
Password: Admin@123
```

#### Admin Dashboard Overview
1. Login with admin credentials
2. You'll see system-wide statistics:
   - Total leaves submitted
   - Pending approvals
   - Approved/Rejected counts
   - Test performance metrics

#### Managing Leave Requests
1. Click **"Manage Leaves"**
2. View all student applications
3. Filter by:
   - Status (Pending/Approved/Rejected)
   - Date range
   - Student name
   - Department
4. Actions available:
   - **Approve**: Manually approve without test
   - **Reject**: Reject with reason
   - **View Details**: See full application
   - **View Test**: Check test performance

#### Creating Questions

##### Creating MCQ Questions
1. Go to **"Manage Questions"**
2. Click **"Add New Question"**
3. Select **"Multiple Choice"** type
4. Fill in:
   - **Question Text**: Clear, concise question
   - **Option A**: First choice
   - **Option B**: Second choice
   - **Option C**: Third choice
   - **Option D**: Fourth choice
   - **Correct Answer**: Select A, B, C, or D
   - **Category**: General/Technical/Aptitude/Logical
   - **Difficulty**: Easy/Medium/Hard
   - **Points**: 5-10 points
   - **Time Limit**: 1-2 minutes
5. Click **"Create Question"**

##### Creating Coding Questions
1. Go to **"Manage Questions"**
2. Click **"Add New Question"**
3. Select **"Coding"** type
4. Fill in:
   - **Problem Title**: Short, descriptive name
   - **Problem Statement**: Detailed explanation
   - **Input Format**: Describe input structure
   - **Output Format**: Describe expected output
   - **Constraints**: Size limits, edge cases
   - **Test Cases**: Add multiple test cases
     - Input data
     - Expected output
     - Mark as public/hidden
   - **Category**: Programming
   - **Difficulty**: Easy/Medium/Hard
   - **Points**: 20-30 points
   - **Time Limit**: 10-15 minutes
5. Click **"Create Question"**

##### Example MCQ Question
```
Question: What is the time complexity of binary search?
A) O(n)
B) O(log n) ✓
C) O(n²)
D) O(1)

Category: Technical
Difficulty: Easy
Points: 5
Time: 1 minute
```

##### Example Coding Question
```
Title: Two Sum Problem

Problem: Given an array of integers and a target,
find two numbers that add up to the target.

Input: nums = [2,7,11,15], target = 9
Output: [0,1]

Constraints: 2 <= nums.length <= 10^4

Test Cases:
1. Input: [2,7,11,15], 9 → Output: [0,1]
2. Input: [3,2,4], 6 → Output: [1,2]

Category: Programming
Difficulty: Medium
Points: 25
Time: 10 minutes
```

#### Managing Users
1. Go to **"Manage Users"**
2. View all registered students
3. Actions:
   - **Edit**: Update user information
   - **Deactivate**: Suspend account
   - **Delete**: Remove user permanently
   - **Reset Password**: Send password reset link

#### Generating Reports
1. Click **"Reports"** in admin menu
2. Select report type:
   - Leave requests by date range
   - Test performance statistics
   - Department-wise analysis
   - User activity logs
3. Choose format: PDF or Excel
4. Click **"Generate Report"**
5. Download the file

---

## 🎓 Understanding the Test System

### Test Structure

#### Multiple Choice Questions (MCQs)
- **Quantity**: 8 questions
- **Format**: 4 options (A, B, C, D)
- **Scoring**: 5-10 points each
- **Time**: 1-2 minutes per question
- **Evaluation**: Instant (automatic)

**Categories:**
1. **General Knowledge**: Current affairs, history, geography
2. **Technical**: Programming concepts, CS fundamentals
3. **Aptitude**: Math, reasoning, problem-solving
4. **Logical**: Patterns, sequences, puzzles

**Example MCQ:**
```
Q: Which data structure uses LIFO principle?
A) Queue
B) Stack ✓
C) Array
D) Tree

Points: 5
Time: 1 minute
```

#### Coding Questions
- **Quantity**: 2 questions
- **Format**: Write code to solve problem
- **Scoring**: 20-30 points each
- **Time**: 10-15 minutes per question
- **Evaluation**: Against test cases

**Supported Languages:**
- JavaScript
- Python
- C++
- Java

**Example Coding Question:**
```
Problem: Reverse a String

Write a function that reverses a given string.

Input: "hello"
Output: "olleh"

Test Cases:
1. "hello" → "olleh"
2. "world" → "dlrow"
3. "" → ""

Points: 20
Time: 10 minutes
```

### Test Timer
- **Duration**: 30 minutes total
- **Warning**: 5-minute warning before timeout
- **Auto-Submit**: Test submits automatically when time expires
- **No Pause**: Timer cannot be paused

### Scoring System

| Score | Result | What Happens |
|-------|--------|--------------|
| 90-100% | **Excellent** | Instant approval + Priority status |
| 70-89% | **Approved** | Leave request granted ✅ |
| 50-69% | **Retest** | Take test again after 24 hours 🔄 |
| 30-49% | **Low Score** | Retest allowed, need improvement |
| 0-29% | **Rejected** | Application denied ❌ |

### Test-Taking Tips

#### For MCQ Questions:
1. ✅ Read the question carefully
2. ✅ Eliminate obviously wrong options
3. ✅ Don't spend too long on one question
4. ✅ Review your answers if time permits
5. ✅ Trust your first instinct

#### For Coding Questions:
1. ✅ Understand the problem fully before coding
2. ✅ Check the constraints and test cases
3. ✅ Write clean, readable code
4. ✅ Test with sample inputs
5. ✅ Handle edge cases
6. ✅ Comment your code if needed

#### Time Management:
- **First 15 minutes**: Answer all MCQs (1-2 min each)
- **Next 15 minutes**: Solve coding questions
- **Last 5 minutes**: Review and submit

---

## 📊 Dashboard Features

### Student Dashboard

#### Statistics Cards
1. **Total Applications**
   - Shows count of all leave requests
   - Color: Blue gradient
   - Icon: File text

2. **Approved**
   - Count of approved leaves
   - Color: Green gradient
   - Icon: Check circle

3. **Pending**
   - Leaves waiting for test/approval
   - Color: Yellow gradient
   - Icon: Clock

4. **Rejected**
   - Count of rejected applications
   - Color: Red gradient
   - Icon: X circle

#### Quick Actions
1. **Apply for Leave**
   - Direct link to application form
   - Blue gradient card

2. **My Leaves**
   - View all your applications
   - Purple gradient card

3. **My Profile**
   - Update your information
   - Green gradient card

#### Recent Leaves Table
- Shows last 5 leave applications
- Columns:
  - Leave Type
  - Dates
  - Days
  - Status
  - Test Score
  - Actions

---

## 🔐 Account Management

### Update Profile
1. Go to **"Profile"** page
2. Edit fields:
   - Name
   - Phone Number
   - Department
   - Year
3. Click **"Update Profile"**
4. Confirmation toast appears

### Change Password
1. Navigate to **"Profile"**
2. Click **"Change Password"**
3. Enter:
   - Current Password
   - New Password
   - Confirm New Password
4. Click **"Change Password"**
5. You'll be logged out and need to login again

### Security Best Practices
- ✅ Use strong passwords (min 6 characters)
- ✅ Mix uppercase, lowercase, numbers
- ✅ Don't share your credentials
- ✅ Logout after use on shared computers
- ✅ Change password regularly

---

## 🎨 UI Navigation Guide

### Main Navigation (Top Bar)
- **Logo**: Click to go home
- **Dashboard**: Your main hub
- **Apply Leave**: Quick access to application form
- **My Leaves**: View all your leaves
- **Profile**: Account settings
- **Logout**: Sign out safely

### Color Coding
- 🔵 **Blue**: Information, primary actions
- 🟢 **Green**: Success, approved
- 🟡 **Yellow**: Warning, pending
- 🔴 **Red**: Error, rejected
- 🟣 **Purple**: Secondary actions

### Status Badges
- **Pending**: Yellow badge - Waiting for test
- **Test Required**: Blue badge - Take test now
- **Test Taken**: Light blue - Test completed, awaiting results
- **Approved**: Green badge - Leave granted ✅
- **Rejected**: Red badge - Application denied ❌
- **Retest**: Orange badge - Take test again 🔄

---

## 🐛 Troubleshooting

### Common Issues & Solutions

#### Can't Login?
- ✅ Check email and password spelling
- ✅ Ensure caps lock is off
- ✅ Try "Forgot Password" link
- ✅ Clear browser cache and cookies

#### Test Timer Not Starting?
- ✅ Refresh the page
- ✅ Check internet connection
- ✅ Try a different browser
- ✅ Contact admin

#### Can't Submit Test?
- ✅ Ensure all questions are answered
- ✅ Check internet connection
- ✅ Wait for timer to finish (auto-submit)
- ✅ Try manual submit button

#### Scores Not Showing?
- ✅ Refresh the page
- ✅ Go to "My Leaves" and check status
- ✅ Contact admin if issue persists

#### Application Not Appearing?
- ✅ Check "My Leaves" page
- ✅ Verify you submitted the form
- ✅ Look for success toast message
- ✅ Contact admin

---

## 📞 Support & Contact

### Get Help
- **Email**: support@leavemanagementsystem.com
- **Phone**: +1-800-LEAVE-MGMT
- **Live Chat**: Available 9 AM - 6 PM
- **Help Center**: www.leavemanagementsystem.com/help

### Report a Bug
1. Go to Help Center
2. Click "Report Bug"
3. Describe the issue
4. Include screenshots
5. Submit the form

### Request a Feature
1. Email: features@leavemanagementsystem.com
2. Describe your idea
3. Explain the use case
4. We'll review and respond

---

## 📚 FAQs

### General Questions

**Q: How long does it take to get leave approved?**
A: Once you submit your test, results are instant. If you score ≥70%, your leave is approved immediately.

**Q: Can I retake the test?**
A: Yes, if you score between 50-69%, you get one retest opportunity after 24 hours.

**Q: What happens if I fail the test?**
A: If you score below 50%, your leave application is rejected. You can apply again later.

**Q: Can I cancel my leave application?**
A: Yes, you can delete pending applications from the "My Leaves" page.

**Q: Is there a limit on leave days?**
A: No system limit, but institutional policies may apply.

### Test-Related Questions

**Q: What if my internet disconnects during the test?**
A: Your progress is saved. Reconnect quickly and continue from where you left off.

**Q: Can I skip questions?**
A: Yes, but unanswered questions receive 0 points.

**Q: How are coding questions evaluated?**
A: Your code runs against multiple test cases. Passing all cases gives full points.

**Q: What programming languages are supported?**
A: JavaScript, Python, C++, and Java.

**Q: Can I use external resources during the test?**
A: No, tests must be completed independently without external help.

---

## 🎯 Best Practices

### For Students
1. ✅ Apply for leave in advance
2. ✅ Prepare well before taking the test
3. ✅ Keep your profile updated
4. ✅ Read test questions carefully
5. ✅ Manage your time effectively

### For Administrators
1. ✅ Regularly update question bank
2. ✅ Monitor test performance metrics
3. ✅ Review rejected applications
4. ✅ Provide feedback to students
5. ✅ Keep system rules clear

---

## 📱 Mobile Usage

### Responsive Design
- ✅ Works on smartphones
- ✅ Tablets supported
- ✅ Touch-friendly interface
- ✅ Optimized for small screens

### Mobile Tips
1. Use landscape mode for tests
2. Ensure stable internet
3. Close other apps
4. Full battery recommended
5. Good lighting for visibility

---

## 🔄 Updates & Changelog

### Version 1.0.0 (Current)
- ✅ Full MERN stack implementation
- ✅ Test-based approval system
- ✅ Admin dashboard
- ✅ Student dashboard
- ✅ Question bank management
- ✅ Real-time test evaluation
- ✅ Responsive UI with Tailwind CSS

### Upcoming Features
- 📧 Email notifications
- 📱 Mobile app
- 🔔 Push notifications
- 📊 Advanced analytics
- 🤖 AI question generation
- 📸 Document upload

---

**Last Updated**: January 2026  
**Version**: 1.0.0  
**Support**: support@leavemanagementsystem.com

---

**Thank you for using our Leave Management System!** 🎓
