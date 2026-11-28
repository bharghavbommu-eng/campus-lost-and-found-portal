# Campus Lost and Found Portal

Responsive campus lost-and-found app using HTML/CSS/JavaScript, Node.js, Express and MongoDB Atlas.

## Features
- Public listings with keyword, lost/found, category, building and date filters.
- Registration, login and logout.
- bcrypt password hashing and JWT in an HttpOnly cookie.
- Protected listing creation, personal dashboard, owner-only update/delete.
- Claims with verification message; administrator approve/reject workflow.
- Admin statistics and listing status management.
- Similar-report warning, responsive UI, validation, Helmet, rate limiting and REST API.

## Requirements
Node.js 20+, npm and MongoDB Atlas. Database: `campus_lost_found`; collections: `users`, `items`, `claims`. Existing user documents are not deleted by the seed script.

## Local setup
1. Clone: `git clone https://github.com/bharghavbommu-eng/campus-lost-and-found-portal.git`
2. `cd campus-lost-and-found-portal`
3. `npm install`
4. Copy `.env.example` to `.env`.
5. Set `MONGODB_URI` to the Atlas connection string for database `campus_lost_found`.
6. Set a random `JWT_SECRET`; configure `ADMIN_EMAIL` and a strong `ADMIN_PASSWORD`.
7. Run `npm run seed` to create the admin (if not already present) and insert 12 sample listings. The seed is idempotent and does not delete user data.
8. Run `npm run dev` or `npm start`; open http://localhost:3000.

Add your public IP in Atlas Network Access for local development. For cloud hosting, allow the host's outbound IP range. Avoid `0.0.0.0/0` unless you understand the exposure. Never commit .env or secrets.

## Pages
- `/` — public board
- `/#login` — login
- `/#register` — registration
- `/#dashboard` — user dashboard
- `/#admin` — administrator dashboard (admin role required)

## API
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /api/health | Public | Health check |
| POST | /api/auth/register | Public | Register |
| POST | /api/auth/login | Public | Login |
| POST | /api/auth/logout | Public | Logout |
| GET | /api/auth/me | User | Current user |
| GET | /api/items | Public | Search/filter listings |
| GET | /api/items/mine | User | Own listings |
| POST | /api/items | User | Create listing |
| PATCH | /api/items/:id | Owner/admin | Update listing |
| DELETE | /api/items/:id | Owner/admin | Delete listing |
| POST | /api/claims | User | Submit claim |
| GET | /api/claims/mine | User | Own claims |
| GET | /api/claims/admin | Admin | All claims |
| PATCH | /api/claims/:id/review | Admin | Approve/reject claim |
| GET | /api/admin/stats | Admin | Dashboard statistics |
| GET | /api/admin/items | Admin | All listings |
| PATCH | /api/admin/items/:id/status | Admin | Update listing status |

## Postman
Import `postman/CampusFind.postman_collection.json`. Set `baseUrl` to `http://localhost:3000`. Run Register or Login first; Postman cookie jar retains the HttpOnly cookie for the same host. Run requests in order. For admin-only tests, log in as an administrator. Do not report tests as passed until actually executed.

## Render deployment
Create a Render Web Service connected to this repo. Build: `npm install`; Start: `npm start`. Configure `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in Render environment settings. Configure Atlas networking for Render. Test `/api/health` and the complete user/admin flow before putting a live URL in your report.

## Academic notes
Use the instructor's exact report template; see `docs/PROJECT_REPORT.md` for a content draft. Add genuine screenshots, understand the code for viva, and disclose AI assistance according to course rules. A production campus service should add institutional email verification, secure image uploads, CSRF protection, audit logging and a privacy policy.
