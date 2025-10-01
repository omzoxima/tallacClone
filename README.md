Tallac Final Project (NestJS + Next.js) - Updated

This archive adds:
- Frontend: User invite form, Knowledge upload UI, Profile change password page.
- Backend: create-invite endpoint storing name/phone/location/territory and sending invite email,
           set-password verifies both token and email, change-password protected by JWT.

Run instructions:
1. Backend
   cd backend
   npm install
   copy .env.example to .env and fill DB & SMTP details
   npm run start:dev

2. Frontend
   cd frontend
   npm install
   npm run dev

Test flow:
- Invite user: POST /users/create-invite (or use frontend /users/invite)
- User receives email with link including token & email -> opens invite page -> set password -> then login
- Knowledge upload: frontend /knowledge/upload -> posts to /knowledge/upload
- Change password: frontend /profile (requires login - token stored in localStorage)
