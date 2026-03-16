#!/bin/bash

# 🚀 AI EXPENSE TRACKER - COMMAND REFERENCE
# Copy and paste these commands to get started

# ============================================
# STEP 1: START BACKEND SERVER
# ============================================
#
# Run this first in Terminal 1:
# 

cd /Users/lokveeraj/Documents/User/ai-expense-tracker/backend
npm run dev

# Expected output:
# 🚀 Server running on http://localhost:3000
# Environment: development
# AI Provider: groq


# ============================================
# STEP 2: START MOBILE APP
# ============================================
#
# Run this in Terminal 2 (keep backend running):
#

cd /Users/lokveeraj/Documents/User/ai-expense-tracker/mobile
npm start

# Expected output:
# Connect with Expo Go
# › Scan the QR code


# ============================================
# HELPFUL COMMANDS
# ============================================

# Test backend health
curl http://localhost:3000/api/health

# Add an expense (test API)
curl -X POST http://localhost:3000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"input": "spent 500 on coffee"}'

# Get all expenses
curl http://localhost:3000/api/expenses

# Delete expense by ID
curl -X DELETE http://localhost:3000/api/expenses/1

# Check if port 3000 is in use
lsof -i :3000

# Kill process on port 3000
kill -9 $(lsof -t -i :3000)

# Install dependencies again
cd backend && npm install
cd ../mobile && npm install

# Build backend (compile TypeScript)
cd backend && npm run build

# ============================================
# ENVIRONMENT SETUP
# ============================================

# Backend API Key Setup:
cat /Users/lokveeraj/Documents/User/ai-expense-tracker/backend/.env
# Should contain: AI_API_KEY=your_key_here

# Mobile API URL Setup:
cat /Users/lokveeraj/Documents/User/ai-expense-tracker/mobile/.env
# Should contain: EXPO_PUBLIC_API_URL=http://localhost:3000

# ============================================
# FOLDERS & FILES
# ============================================

# Backend folder structure
tree /Users/lokveeraj/Documents/User/ai-expense-tracker/backend/src

# Mobile folder structure  
tree /Users/lokveeraj/Documents/User/ai-expense-tracker/mobile/src

# View database file
ls -la /Users/lokveeraj/Documents/User/ai-expense-tracker/backend/data/

# ============================================
# DOCUMENTATION
# ============================================

# Read full documentation
cat /Users/lokveeraj/Documents/User/ai-expense-tracker/README.md

# Read quick start guide
cat /Users/lokveeraj/Documents/User/ai-expense-tracker/QUICKSTART.md

# ============================================
# GIT COMMANDS (when ready to commit)
# ============================================

cd /Users/lokveeraj/Documents/User/ai-expense-tracker

# Check git status
git status

# Add all files
git add .

# Commit
git commit -m "feat: complete AI expense tracker app"

# View git log
git log --oneline
