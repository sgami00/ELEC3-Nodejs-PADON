
# N6 - Middleware and API Testing

**Name:** Martin Angel Padon  
**Section:** IV-BSIT B  
**Activity:** N6 - Middleware and API Testing  
**Date:** December 4, 2026

## Description

This activity demonstrates middleware implementation and API testing using Node.js. It uses the student REST-style API from N5 and adds two custom middleware functions.

## How to Run

1. Open the terminal.
2. Navigate to the `n6-middleware` folder.
3. Run the following command:

```bash
node server.js
```

4. The server will run at:

```text
http://localhost:8002
```

## Middleware Functions

### 1. Logger Middleware

- Logs the HTTP request method.
- Displays the requested URL.
- Records the date and time of each request.

### 2. JSON Header Middleware

- Sets the response Content-Type to `application/json`.
- Applies the JSON header to API responses.
- Helps keep response headers consistent.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Display all students |
| GET | `/api/students/:id` | Display a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## API Testing

The endpoints can be tested using Postman or Thunder Client.

Make sure to test all five endpoints and capture screenshots of:
- Successful GET request
- Successful GET by ID request
- Successful POST request
- Successful PUT request
- Successful DELETE request
- Terminal output showing the logger middleware

## Technologies Used

- Node.js
- JavaScript
- Built-in HTTP Module
- JSON
- Postman / Thunder Client
