# Backend Input Guide – Virtual Event Hosting Platform

Backend runs on `http://localhost:8080` and the API base is `http://localhost:8080/api`.
Swagger UI: `http://localhost:8080/swagger-ui/index.html`

## 1. Create an Organizer account
Use the React Sign up page, or Swagger:

`POST /api/auth/register`

```json
{
  "name": "Kiruthika",
  "email": "kiruthika@example.com",
  "password": "Kiruthika@123",
  "role": "ORGANIZER"
}
```

Password must contain at least 8 characters, including upper case, lower case, number and special character.

## 2. Login
`POST /api/auth/login`

```json
{
  "email": "kiruthika@example.com",
  "password": "Kiruthika@123"
}
```

Copy the returned JWT. In Swagger click **Authorize** and enter:

`Bearer <your-token>`

## 3. Create an Event
Only ORGANIZER or ADMIN can create events.

`POST /api/events`

```json
{
  "title": "AI Innovation Summit 2026",
  "description": "A virtual event about practical artificial intelligence, innovation and emerging technology.",
  "type": "CONFERENCE",
  "dateTime": "2026-10-15T10:00:00",
  "organizerName": "Kiruthika",
  "eventLink": "https://example.com/ai-summit",
  "timeZone": "Asia/Kolkata"
}
```

The date/time must be in the future.

Available event types are shown by Swagger for `EventType`.

## 4. Add a Session to an Event
First create an event and note its ID. If the event ID is `1`:

`POST /api/events/1/sessions`

```json
{
  "title": "Opening Ceremony",
  "description": "Welcome and introduction to the event.",
  "type": "KEYNOTE",
  "startTime": "2026-10-15T10:00:00",
  "endTime": "2026-10-15T10:45:00",
  "speakerName": "Event Host",
  "moderatorName": "Moderator"
}
```

The session start time must be in the future and the end time should be after the start time.

## 5. Add a Virtual Booth
For event ID `1`:

`POST /api/events/1/booths`

```json
{
  "name": "Technology Partner Booth",
  "description": "Explore technology resources, products and opportunities.",
  "logoUrl": "https://example.com/logo.png",
  "websiteUrl": "https://example.com"
}
```

## 6. Publish the Event
After creating the event:

`POST /api/events/1/publish`

Only the event owner or ADMIN can publish it.

## 7. RSVP
Login as an attendee and use:

`POST /api/events/1/rsvp`

JSON body:

```json
{
  "attendeeName": "Student One"
}
```

The event must be PUBLISHED or LIVE, and a user cannot register twice.

## 8. Useful GET requests

- `GET /api/events` – list events
- `GET /api/events/{id}` – event details
- `GET /api/events/{id}/sessions` – sessions for an event
- `GET /api/events/{id}/booths` – booths for an event
- `GET /api/dashboard` – dashboard statistics

## Important: no default events
This final version intentionally creates **no sample events, sessions or booths**. The dashboard will show zero until you create real data.

If you previously ran an older ZIP that inserted sample data, stop Spring Boot and delete the local H2 database files under:

`backend/data/`

Then start the final version again. The application will create a fresh empty event database (plus the built-in admin account).
