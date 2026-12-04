
# N5 - REST-Style API

**Name:** Martin Angel Padon  
**Section:** IV-BSIT B  
**Activity:** N5 - REST-Style API  
**Date:** December 4, 2026

## Description

This activity demonstrates how to create a REST-style API using Node.js built-in HTTP module. The API manages student records stored in an array without using a database.

## How to Run

1. Open the terminal.
2. Navigate to the `n5-api` folder.
3. Run the following command:

```bash
node server.js
```

4. The server will run at:

```text
http://localhost:8001
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Display all students |
| GET | `/api/students/:id` | Display a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## Sample JSON for POST

```json
{
  "name": "Juan Dela Cruz",
  "course": "BSIT",
  "year": "2nd Year"
}
```

## Technologies Used

- Node.js
- JavaScript
- Built-in HTTP Module
- JSON

## Storage

Student records are temporarily stored in a JavaScript array. No database is used.
