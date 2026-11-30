# Virtual Event Hosting Platform — Final Review Build

A React + Spring Boot Virtual Event Hosting Platform prepared around the supplied project question and SRS. The implementation focuses on the review-critical flow: authentication, role-based access, event creation/validation, event listing, calendar, RSVP, lifecycle management, sessions, booths, networking APIs and analytics.

## Ports
- Frontend: http://localhost:8081
- Backend: http://localhost:8080
- API base: http://localhost:8080/api
- Swagger: http://localhost:8080/swagger-ui/index.html

## Backend
```powershell
cd backend
mvn clean spring-boot:run
```
Default database is H2 file storage under `backend/data`, so MySQL is not required for the review demo. A MySQL profile is also supplied in `src/main/resources/application-mysql.properties`.

## Frontend
```powershell
cd frontend
npm install
npm start
```
The frontend `.env` contains:
`REACT_APP_API_BASE_URL=http://localhost:8080/api`
`PORT=8081`

## Authentication demo
Admin:
- Email: `admin@vep.local`
- Password: `Admin@12345`

For event creation, create a new account with role **Organizer**, or use the admin account. Attendees can browse and RSVP but cannot create events.

## Dashboard and event details
The dashboard intentionally contains only useful project information: event, session, registration and virtual-booth totals, upcoming events, upcoming sessions and exhibitors. It does not show a review checklist or security-demo panel.

Each event has a **View details** page. Organizers/admins can add sessions to their own events, and organizers/admins/sponsors can add virtual booths. Attendees can view the event program and exhibition information.

On first startup, if the database has no sessions or booths, the backend creates realistic demo sessions and booths for up to two existing events. This is why a fresh review database will show non-zero session and booth counts. The seed runs only when those tables are empty.

## Review flow
2. Start frontend on 8081.
3. Sign up as Organizer or log in as Admin.
4. Open Events → Create Event.
5. Fill all fields with a future date/time and an `http://` or `https://` event link.
6. Create → event is saved as Draft.
7. Publish the Draft → it becomes Published.
8. Log in as another user → RSVP to a Published event.
9. Dashboard displays authenticated role and platform metrics.

## Core API
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/profile`
- GET `/api/events`
- POST `/api/events`
- GET `/api/events/{id}`
- PUT `/api/events/{id}`
- DELETE `/api/events/{id}`
- POST `/api/events/{id}/rsvp`
- POST `/api/events/{id}/publish`
- PUT `/api/events/{id}/status?status=LIVE`
- GET `/api/events/{id}/sessions`
- GET `/api/events/{id}/booths`
- GET `/api/analytics/dashboard`

## Important role behavior
- ATTENDEE: browse + RSVP.
- ORGANIZER: create/manage own events and publish them.
- ADMIN: full event management and analytics access.
- SPEAKER, SPONSOR and MODERATOR are available as roles for the expanded SRS workflow and have protected API areas.

## Troubleshooting the previous error

## Data policy in the final review build
This build does not seed sample events, sessions or booths. The dashboard counts are real database counts. Create an Organizer account, create an event, then add sessions/booths from the event details page or through the REST API/Swagger.

See `BACKEND_INPUT_GUIDE.md` for exact JSON input examples.
