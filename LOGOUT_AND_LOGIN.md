# 🔴 IMPORTANT: You Need to Logout and Login Again!

## Problem:
The quiz/test is not showing because you are logged in with an **OLD USER TOKEN** that no longer exists in the database.

## Solution (2 Steps):

### Step 1: Logout
1. Click the **"Logout"** button in the top right corner of the page
2. You will be redirected to the landing page

### Step 2: Login Again
1. Click **"Student Login"** button
2. Enter these credentials:
   ```
   Email: student@test.com
   Password: Student@123
   ```
3. Click Login

## After Login, You Will See:
✅ Purple banner saying "Eligibility Test Required"  
✅ "Take Test Now" button  
✅ Locked "Apply Leave" buttons  
✅ Dashboard loads successfully  

## Then You Can:
1. Click "Take Test Now"
2. Answer 10 random questions
3. Score 80%+ to unlock leave application

---

**Why This Happened:**
- We ran the seeder script which cleared all old users and created new ones
- Your browser still has the old user's authentication token
- The backend doesn't recognize this old token
- Logging out clears the old token, logging in gets you a fresh token

**Action Required:** Please LOGOUT and LOGIN again now! 👆
