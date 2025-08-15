# Simple CRUD API

A simple Node.js REST API for managing items with full CRUD operations and Jest/Supertest testing.

## Features

- Create, Read, Update, Delete (CRUD) operations for items
- In-memory data storage
- RESTful API design
- Comprehensive test coverage with Jest and Supertest
- Error handling and validation
- CORS enabled

## Installation

```bash
npm install
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will run on `http://localhost:3000`

## Running Tests

```bash
npm test
```

## API Endpoints

### Health Check
- **GET** `/health` - Check if server is running

### Items CRUD Operations

#### Get All Items
- **GET** `/items`
- Returns all items

#### Get Single Item
- **GET** `/items/:id`
- Returns a specific item by ID

#### Create Item
- **POST** `/items`
- Body: `{ "name": "string", "description": "string" }`
- `name` is required, `description` is optional

#### Update Item
- **PUT** `/items/:id`
- Body: `{ "name": "string", "description": "string" }`
- `name` is required

#### Delete Item
- **DELETE** `/items/:id`
- Deletes the specified item

## Item Structure

```json
{
  "id": 1,
  "name": "Sample Item",
  "description": "This is a sample item",
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```

## Response Format

All responses follow this structure:

```json
{
  "success": true,
  "data": {},
  "message": "Optional message"
}
```

## Testing

The application includes comprehensive tests covering:
- All CRUD operations
- Error handling
- Validation
- Edge cases
- 404 scenarios

Tests are written using Jest and Supertest for API testing.

## Project Structure

```
├── server.js          # Main application file
├── server.test.js     # Test file
├── package.json       # Dependencies and scripts
└── README.md         # This file
```