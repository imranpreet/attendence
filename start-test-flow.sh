#!/bin/bash

# Quick Start Script for Test Flow

echo "🚀 Starting Attendance Management System with New Test Flow"
echo "==========================================================="
echo ""

# Check if MongoDB is running
echo "📊 Checking MongoDB connection..."
mongod --version > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ MongoDB is available"
else
    echo "⚠️  MongoDB might not be installed. Please ensure MongoDB is running."
fi

echo ""
echo "🔧 Installing dependencies (if needed)..."

# Install backend dependencies
if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
fi

# Install frontend dependencies
if [ ! -d "client/node_modules" ]; then
    echo "Installing frontend dependencies..."
    cd client && npm install && cd ..
fi

echo ""
echo "📝 Summary of Changes:"
echo "----------------------"
echo "✅ Test now has 3 stages:"
echo "   1. Quiz Section (7 MCQ questions)"
echo "   2. Coding Section (3 coding problems)"
echo "   3. Assessment (Results & Score)"
echo ""
echo "✅ Updated files:"
echo "   - client/src/pages/EligibilityTest.jsx"
echo "   - controllers/eligibilityTestController.js"
echo "   - add-coding-questions.js (new)"
echo ""

echo "🎮 To start the application:"
echo "----------------------------"
echo "Option 1 - Start both servers:"
echo "  npm run dev:full"
echo ""
echo "Option 2 - Start separately:"
echo "  Terminal 1: npm run dev        # Backend on port 5000"
echo "  Terminal 2: cd client && npm run dev  # Frontend on port 3000"
echo ""

echo "📖 Read TEST_FLOW_COMPLETE.md for detailed documentation"
echo ""
echo "🎯 Ready to test! Good luck!"
