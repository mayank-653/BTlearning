# BT Academy - Learning Management System PRD

## Original Problem Statement
Build a complete online course platform named BT Academy with a modern, responsive, and user-friendly interface. The platform supports Admin and Student roles with course management, Razorpay payments, progress tracking, and certificate generation.

## User Personas
1. **Admin** - Manages courses, students, enrollments, and certificates
2. **Student** - Browses courses, enrolls via payment, learns, tracks progress, earns certificates

## Core Requirements (Static)
- Secure authentication (JWT + Google OAuth)
- Course CRUD with video lessons (upload + embed)
- Razorpay payment integration
- Progress tracking per enrollment
- Certificate generation with unique IDs (e.g., BT-2026-AI-000123)
- Certificate verification system
- Role-based access control
- Responsive design

## What's Been Implemented ✅
**Date: January 28, 2026**

### Backend (FastAPI)
- User authentication (register, login, JWT tokens, Google OAuth via Emergent Auth)
- Course CRUD APIs with lessons
- Enrollment management
- Payment order creation and verification (Razorpay LIVE keys configured)
- Progress tracking API
- Certificate generation with unique numbers
- Admin analytics API
- Seed courses endpoint (10 pre-added courses)

### Frontend (React + Tailwind + Shadcn UI)
- Landing page with hero, features, course preview, CTA
- Student authentication (Login/Signup with JWT + Google OAuth)
- Course catalog with search and category filters
- Course detail page with curriculum accordion
- Course learning page with video player (ReactPlayer)
- Student dashboard with progress stats
- Certificate view and download
- Certificate verification page
- Admin portal:
  - Admin login page
  - Admin dashboard with analytics charts
  - Course management (CRUD)
  - Student management
  - Certificate management (view, verify, reissue)

### Pre-Added Courses (10)
1. Generative AI Fundamentals - ₹4,999
2. Digital Marketing Certification - ₹3,999
3. Basic Computer Course A to Z - ₹1,999
4. Data Analyst Professional - ₹5,999
5. Data Science Fundamentals - ₹5,499
6. Web Development Guide - ₹4,499
7. Machine Learning Engineer - ₹6,999
8. Google Cloud Certifications - ₹5,999
9. AWS Certifications - ₹5,999
10. Microsoft Certifications - ₹5,499

## Credentials
- **Admin Login**: admin@bikertechie.com / System55@@
- **Razorpay**: LIVE keys configured

## Prioritized Backlog

### P0 (Critical) - Done ✅
- [x] User authentication
- [x] Course display
- [x] Razorpay payment integration
- [x] Enrollment system
- [x] Progress tracking
- [x] Certificate generation

### P1 (High Priority) - Remaining
- [ ] Email notifications (enrollment confirmation, certificate issued)
- [ ] Password reset via email
- [ ] Course ratings and reviews
- [ ] Student profile editing

### P2 (Nice to Have)
- [ ] Course completion reminders
- [ ] Discussion forums per course
- [ ] Quiz/assessment system
- [ ] Instructor dashboard
- [ ] Course bundles/discounts
- [ ] Referral system

## Tech Stack
- **Frontend**: React 19, Tailwind CSS, Shadcn UI, Framer Motion, ReactPlayer
- **Backend**: FastAPI, Motor (MongoDB async), Razorpay SDK
- **Database**: MongoDB
- **Auth**: JWT + Emergent Google OAuth
- **Payment**: Razorpay (LIVE)

## Next Tasks
1. Add email notifications for enrollment/certificate
2. Implement course ratings and reviews
3. Add quiz/assessment feature per lesson
4. Create instructor role for course creation
