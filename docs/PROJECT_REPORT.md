# Campus Lost and Found Portal — Report Draft

**Use the exact Sai University report template from the instructor.** Transfer these sections into it, replace placeholders, attach genuine screenshots, and record only tests actually executed.

## Cover page
Project: Campus Lost and Found Portal  
Course: Web Technology and Internet Programming  
Programme: B.Tech Computer Science  
Academic Year: 2026–2027  
Student: [Friend's full name] · Register No: [Number] · Faculty: [Name] · Date: [Date]

## Abstract
The Campus Lost and Found Portal is a responsive, database-driven web application for reporting missing belongings, publishing found-item notices, searching listings and submitting claims. HTML, CSS and JavaScript provide the interface; Node.js and Express provide REST APIs; MongoDB stores persistent records. Authentication and administrator claim review support the workflow.

## 1. Introduction
Manual lost-property processes depend on notice boards and informal messages. This application centralises reports and claim review in a searchable campus portal.

## 2. Objectives
- Report lost and found belongings.
- Search by keyword, category, listing type and campus building.
- Support secure registration and login.
- Submit and review claims.
- Provide user and administrator dashboards.
- Store records persistently in MongoDB.

## 3. Technology stack
HTML5, CSS3, JavaScript ES6, Fetch API, Node.js, Express, MongoDB Atlas, Mongoose, bcrypt, JWT, Helmet, express-rate-limit, GitHub and Postman.

## 4. Functional requirements
Registration/login/logout; public listing search; lost/found report creation; category/building/date filters; claim submission; user dashboard; admin claim review; item status management.

## 5. System design
Browser UI → Express REST API → Mongoose models → MongoDB Atlas. Collections: users (name, email, password hash, role), items (title, category, description, location, date, type, status, owner), claims (item, claimant, message, review status). A user can create many listings; a listing can receive claims from users; each claim references one user and one item.

## 6. Implementation
Explain the public board, login/register, dashboard, admin dashboard, Express routes, middleware, validation, password hashing, and MongoDB models. Add selected code snippets and explain them in your own words.

## 7. Additional feature
Building filter, newest/oldest sorting, and a similar-report warning shown when a user submits a matching recent report.

## 8. Testing
Execute the Postman collection. Fill the actual result column only after running each test.

| Test | Expected | Actual |
|---|---|---|
| Health check | 200 | [Fill] |
| Valid registration | 201 | [Fill] |
| Invalid registration | 400 | [Fill] |
| Login | 200 | [Fill] |
| Protected profile without login | 401 | [Fill] |
| Create listing | 201 | [Fill] |
| Search/filter | 200 | [Fill] |
| Submit claim | 201 | [Fill] |
| Normal user accesses admin route | 403 | [Fill] |
| Admin reviews claim | 200 | [Fill] |

## 9. Screenshots
Home page desktop/mobile; register/login; report form; filtered listings; user dashboard; admin dashboard; Atlas collections (hide private data); Postman results; deployed app and health endpoint.

## 10. Deployment
State actual host, deployment date, environment variables (not secret values), and live URL only after deploying and verifying.

## 11. Results and discussion
[Document actual outcomes and limitations after testing.]

## 12. Conclusion and future scope
The portal demonstrates a full-stack campus lost-and-found workflow. Future scope: image upload storage, email notifications, institutional email verification, audit logs and QR-based claim verification.

## References
https://nodejs.org/docs/latest/api/ · https://expressjs.com/ · https://www.mongodb.com/docs/ · https://mongoosejs.com/docs/ · https://developer.mozilla.org/

## AI assistance disclosure
Follow course policy. If required, disclose that an AI assistant helped with planning, drafting, debugging or documentation. Review, test and understand all submitted code.
