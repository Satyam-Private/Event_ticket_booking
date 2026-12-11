TDD Kata: Event Ticket Booking System
Objective

The goal of this kata is to design, build, and test a full-stack Event Ticket Booking System. This project will test your skills in API development, database management, frontend implementation, testing, and modern development workflows, including the use of AI tools.

Core Requirements
1. Backend API (RESTful)

You are to build a robust backend API that will serve as the brain of the application.

Technology: Choose one of the following:

Node.js/TypeScript (with Express/NestJS)
Python (with Django/FastAPI)
Ruby (with Rails)

Database: The application must connect to a database (e.g., PostgreSQL, MongoDB, SQLite). An in-memory database is not sufficient.

User Authentication
Users must be able to register and log in.
Implement token-based authentication (e.g., JWT) to secure certain API endpoints.
API Endpoints

Auth

POST /api/auth/register
POST /api/auth/login

Events (Protected)

POST /api/events – Add a new event (Admin only).
GET /api/events – View a list of all upcoming events.
GET /api/events/search – Search for events by name, venue, category, date range, or price range.
PUT /api/events/:id – Update an event's details (Admin only).
DELETE /api/events/:id – Delete an event (Admin only).

Bookings (Protected)

POST /api/events/:id/book
Book tickets for an event.
Request body example: { "tickets": 2 }
Seats available decrease accordingly.
POST /api/events/:id/add-seats
Add seats to an event.
Example: { "seats": 50 }
Admin only.
GET /api/bookings/me
View the logged-in user's bookings.
POST /api/bookings/:id/cancel
Cancel a booking (only the user who made it).
Event Fields

Each event must have:

Unique ID
Event code
Name
Venue
Category (concert, conference, sports, theatre, etc.)
Date and time
Ticket price
Number of seats available
Business Rules

Unique event code

No two events may share an event code.
Duplicate codes must be rejected with a clear error.

Ticket count

Must be a whole number.
Minimum value: 1.
Cannot exceed seats available.
Invalid requests must not alter seat counts.

No past events

Events that have already passed cannot be booked.

Booking record Every successful booking must store:

User
Event
Number of tickets
Total price
Booking date/time
Status (confirmed or cancelled)

Cancellation

Only the booking owner may cancel.
Cancellation allowed only before the event starts.
Cancellation returns tickets to available seats.
Booking cannot be cancelled twice.
2. Frontend Application

You must build a modern Single-Page Application (SPA).

Technology
HTML5
CSS3
Tailwind
React
Functionality
User registration form.
User login form.
Dashboard/homepage displaying upcoming events.
Search and filter functionality.
"Book" button allowing users to select ticket quantity.
Button disabled when:
Event is sold out.
Event has already started.
"My Bookings" page displaying user bookings.
"Cancel" button for eligible bookings.
Admin UI for:
Add event
Update event
Delete event
Add seats
Design

The application should be:

Visually appealing
Responsive
User-friendly
Process & Technical Guidelines
1. Test-Driven Development (TDD)

Write tests before implementing functionality.

Expected:

Red → Green → Refactor workflow.
Clear TDD-oriented commit history.
High test coverage with meaningful test cases.
2. Clean Coding Practices
Follow SOLID principles.
Write maintainable code.
Use meaningful comments and naming conventions.
3. Git & Version Control
Use Git.
Commit frequently.
Write clear, descriptive commit messages.
4. AI Usage Policy (Important)

AI use is encouraged and expected. However, transparency is mandatory.

AI Co-authorship

For every commit where AI is used:

Add AI as a co-author.

Example:

git commit -m "feat: Implement user registration endpoint
 
Used an AI assistant to generate the initial boilerplate for the
controller and service, then manually added validation logic.
 
Co-authored-by: AI Tool Name <AI@users.noreply.github.com>"

README Documentation

Your README must contain a section titled:

"My AI Usage"

Include:

AI tools used (GitHub Copilot, ChatGPT, Gemini, etc.)
How they were used
Reflection on AI's impact on your workflow
Interview Discussion

Be prepared to discuss AI usage during the interview.

Deliverables

Provide:

Public Git repository link OR Git bundle.
Comprehensive README containing:
Project explanation
Local setup instructions
Screenshots
Mandatory "My AI Usage" section
Test report
A prompts/ folder containing complete AI chat histories or public share links.
Include every AI session used.
Do not summarize or edit histories.
You may redact:
Credentials
Personal information
Local file paths
Optional (Brownie Points)

Deploy the application and provide a live link (e.g., Vercel, Netlify, Heroku, AWS).

Fresh Submission Requirement
Start a new repository specifically for this assessment.
The first commit must be dated after receiving the assessment.
Reusing repositories from older Incubyte assessments is not allowed.
Plagiarism Policy
Plagiarism is strictly forbidden.
AI assistance is allowed.
Copying code from other repositories or developers results in immediate rejection.
How to Submit
Option 1: GitHub Link

Share the public GitHub repository URL.

Option 2: Git Bundle
Commit all work.
Run:
git bundle create <your-full-name>.bundle --all
Verify:
git bundle verify <your-full-name>.bundle
Upload the generated .bundle file using the upload link provided in the assessment.