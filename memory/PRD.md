# BT Academy - Product Requirements Document

## Original Problem Statement
Build a complete online course platform named BT Academy with Admin and Student roles, featuring:
- Secure authentication (JWT + Google OAuth)
- Course management with video lessons
- Payment integration (Razorpay)
- Progress tracking and certificates with unique IDs
- 10 pre-added courses

## User Choices
- Payment Gateway: Razorpay (SKIPPED - demo mode enabled)
- Video Hosting: Both upload and YouTube/Vimeo embed
- Authentication: Both JWT and Google OAuth
- Design Theme: Light professional theme
- Admin Credentials: admin@bikertechie.com / System55@@

## Architecture

### Backend (FastAPI + MongoDB)
- `/app/backend/server.py` - Main API with all endpoints
- Authentication: JWT + Emergent Google OAuth
- Database: MongoDB with collections for users, courses, enrollments, certificates, payments

### Frontend (React + Tailwind + Shadcn UI)
- `/app/frontend/src/pages/` - All page components
- Design: Sapphire Blue (#0F52BA) + Persian Green (#00A896)
- Fonts: Outfit (headings), DM Sans (body), Playfair Display (certificates)

## What's Been Implemented ✅

### Date: January 28, 2026

**Student Features:**
- Landing page with hero, features, course preview, CTA
- Student signup/login (JWT-based)
- Google OAuth integration ready
- Course catalog with search and category filters
- Course detail pages with curriculum
- Course learning page with video player (YouTube embed)
- Progress tracking (mark lessons complete)
- Certificate generation with unique IDs (BT-YEAR-CODE-XXXXXX)
- Certificate download and sharing

**Admin Features:**
- Admin login portal
- Dashboard with analytics (students, courses, enrollments, revenue)
- Course CRUD management
- Lesson management (add/edit/delete)
- Student management
- Enrollment management
- Certificate management (view, verify, reissue)

**System Features:**
- 10 pre-seeded courses (AI, Cloud, Data Science, Marketing, etc.)
- Certificate verification system (/verify/:certificateNumber)
- Demo mode for free enrollment (when Razorpay not configured)

## Prioritized Backlog

### P0 - Critical (Skipped by User)
- [ ] Razorpay payment integration (requires API keys)

### P1 - High Priority
- [ ] Video upload functionality (currently embed-only)
- [ ] Email notifications (enrollment, completion)
- [ ] Password reset via email

### P2 - Medium Priority
- [ ] Course reviews and ratings
- [ ] Quiz/assessment system
- [ ] Discussion forums
- [ ] Instructor profiles

### P3 - Nice to Have
- [ ] Course bundling/discounts
- [ ] Referral system
- [ ] Mobile app (React Native)
- [ ] Analytics export

## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- POST /api/auth/logout
- POST /api/auth/session (Google OAuth)

### Courses
- GET /api/courses
- GET /api/courses/:id
- GET /api/categories

### Enrollments
- GET /api/enrollments
- GET /api/enrollments/:courseId
- POST /api/enrollments/:courseId/progress

### Payments
- POST /api/payments/create-order
- POST /api/payments/verify

### Certificates
- GET /api/certificates
- GET /api/certificates/:id
- GET /api/certificates/verify/:number

### Admin
- GET /api/admin/courses
- POST /api/admin/courses
- PUT /api/admin/courses/:id
- DELETE /api/admin/courses/:id
- POST /api/admin/courses/:id/lessons
- GET /api/admin/students
- GET /api/admin/enrollments
- GET /api/admin/certificates
- POST /api/admin/certificates/reissue/:id
- GET /api/admin/analytics
- POST /api/admin/seed-courses
- POST /api/admin/init

## Credentials
- Admin: admin@bikertechie.com / System55@@
