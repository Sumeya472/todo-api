# Todo API

## Description

Todo API is a simple RESTful API built using Node.js and Express.js. It allows users to create, read, update, delete, and filter todo tasks.

The project uses an in-memory array to store todo data, so no database is required. The data resets whenever the server restarts.

## Technologies Used

- Node.js
- Express.js 5
- JavaScript (ES Modules)

## Project Structure

```text
todo-api/
├── package.json
└── src/
    ├── app.js
    ├── middleware/
    │   ├── logger.js
    │   └── requireKey.js
    └── routes/
        └── todos.js
```

## Installation and Setup

1. Clone or download the project.
2. Open the project folder in your terminal.
3. Install the dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

The server runs on:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint            | Description          |
| ------ | ------------------- | -------------------- |
| GET    | `/`                 | Check API status     |
| GET    | `/todos`            | Get all todos        |
| GET    | `/todos?done=true`  | Get completed todos  |
| GET    | `/todos?done=false` | Get incomplete todos |
| GET    | `/todos/:id`        | Get a todo by ID     |
| POST   | `/todos`            | Create a new todo    |
| PATCH  | `/todos/:id`        | Update a todo        |
| DELETE | `/todos/:id`        | Delete a todo        |

## Example Todo Object

```json
{
  "id": 1,
  "title": "Complete assignment",
  "done": false
}
```

## API Key

The DELETE endpoint requires an API key in the request header:

- Header: `x-api-key`
- Value: `secret`

## Error Handling

The API returns appropriate HTTP status codes and JSON error messages for invalid requests, missing todos, unauthorized requests, and server errors.
