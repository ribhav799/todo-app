# Todo Application - Comprehensive Plan

## Project Overview
A simple single-user todo application with Flask backend, SQLite database, and vanilla JavaScript frontend supporting full CRUD operations.

---

## 1. Project Directory Structure

```
todo-app/
├── backend/
│   ├── app.py                 # Main Flask application
│   ├── database.py            # Database initialization and models
│   ├── requirements.txt       # Python dependencies
│   └── todos.db              # SQLite database (auto-generated)
├── frontend/
│   ├── index.html            # Main HTML page
│   ├── styles.css            # CSS styling
│   └── app.js                # JavaScript for frontend logic
└── README.md                 # Setup and usage instructions
```

**Rationale:**
- Clear separation between backend and frontend
- Simple, flat structure for easy navigation
- Self-contained components for maintainability

---

## 2. Technology Stack Recommendations

### Backend Stack
- **Framework**: Flask 3.0+
  - Lightweight and perfect for simple APIs
  - Minimal boilerplate code
  - Excellent documentation
- **Database**: SQLite3
  - Built-in with Python (no installation needed)
  - File-based (no server setup required)
  - Perfect for single-user applications
- **CORS**: Flask-CORS
  - Enables frontend-backend communication
  - Simple configuration
- **Python Version**: 3.8+

### Frontend Stack
- **HTML5**: Semantic markup for structure
- **CSS3**: Modern styling with Flexbox/Grid
- **Vanilla JavaScript (ES6+)**: 
  - No framework overhead
  - Direct DOM manipulation
  - Native Fetch API for HTTP requests
  - Async/await for clean asynchronous code

### Development Tools
- **venv**: Python virtual environment for dependency isolation
- **Live Server**: Simple HTTP server for frontend development

---

## 3. Database Schema

### Table: `todos`

| Column      | Type         | Constraints                    | Description                |
|-------------|--------------|--------------------------------|----------------------------|
| id          | INTEGER      | PRIMARY KEY, AUTOINCREMENT     | Unique todo identifier     |
| title       | TEXT         | NOT NULL                       | Todo title/description     |
| completed   | BOOLEAN      | NOT NULL, DEFAULT 0            | Completion status (0/1)    |
| created_at  | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP      | Creation timestamp         |

### SQL Schema Definition
```sql
CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed BOOLEAN NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Design Decisions:**
- Simple schema with only essential fields
- Auto-incrementing ID for easy reference
- Boolean for completion status (simple toggle)
- Timestamp for potential future sorting/filtering

---

## 4. API Endpoints Specification

### Base URL
```
http://localhost:5000/api
```

### Endpoint Details

#### 1. Get All Todos
```
GET /api/todos
```
**Response (200 OK):**
```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "completed": false,
    "created_at": "2026-01-20T12:00:00"
  },
  {
    "id": 2,
    "title": "Finish project",
    "completed": true,
    "created_at": "2026-01-20T13:00:00"
  }
]
```

#### 2. Get Single Todo
```
GET /api/todos/<id>
```
**Response (200 OK):**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "completed": false,
  "created_at": "2026-01-20T12:00:00"
}
```
**Error (404 Not Found):**
```json
{
  "error": "Todo not found"
}
```

#### 3. Create New Todo
```
POST /api/todos
Content-Type: application/json
```
**Request Body:**
```json
{
  "title": "Buy groceries"
}
```
**Response (201 Created):**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "completed": false,
  "created_at": "2026-01-20T12:00:00"
}
```

#### 4. Update Todo
```
PUT /api/todos/<id>
Content-Type: application/json
```
**Request Body (partial update supported):**
```json
{
  "title": "Buy groceries and cook dinner",
  "completed": true
}
```
**Response (200 OK):**
```json
{
  "id": 1,
  "title": "Buy groceries and cook dinner",
  "completed": true,
  "created_at": "2026-01-20T12:00:00"
}
```

#### 5. Delete Todo
```
DELETE /api/todos/<id>
```
**Response (200 OK):**
```json
{
  "message": "Todo deleted successfully"
}
```

### Error Handling
- **400 Bad Request**: Invalid request body
- **404 Not Found**: Todo doesn't exist
- **500 Internal Server Error**: Database or server errors

---

## 5. Backend Architecture

### File: `backend/requirements.txt`
```
Flask==3.0.0
Flask-CORS==4.0.0
```

### File: `backend/database.py`
**Responsibilities:**
- Initialize SQLite database
- Create tables if they don't exist
- Provide database connection helper
- Define database operations (CRUD)

**Key Functions:**
- `init_db()`: Initialize database and create tables
- `get_db_connection()`: Get database connection with row factory
- `get_all_todos()`: Retrieve all todos
- `get_todo_by_id(id)`: Retrieve single todo
- `create_todo(title)`: Create new todo
- `update_todo(id, title, completed)`: Update existing todo
- `delete_todo(id)`: Delete todo

### File: `backend/app.py`
**Responsibilities:**
- Initialize Flask application
- Configure CORS
- Define API routes
- Handle HTTP requests/responses
- Error handling

**Route Handlers:**
- `GET /api/todos`: List all todos
- `GET /api/todos/<id>`: Get specific todo
- `POST /api/todos`: Create new todo
- `PUT /api/todos/<id>`: Update todo
- `DELETE /api/todos/<id>`: Delete todo

**Configuration:**
- Port: 5000
- Debug mode: True (development)
- CORS: Allow all origins (development)

---

## 6. Frontend Architecture

### File: `frontend/index.html`
**Structure:**
```html
<!DOCTYPE html>
<html>
  <head>
    - Meta tags (charset, viewport)
    - Title
    - Link to styles.css
  </head>
  <body>
    - Header with app title
    - Form for adding new todos
      - Input field for todo title
      - Submit button
    - Todo list container
      - Dynamic list items (populated by JS)
    - Script tag for app.js
  </body>
</html>
```

**Key Elements:**
- `#todo-form`: Form for creating todos
- `#todo-input`: Input field for todo title
- `#todo-list`: Container for todo items
- Each todo item contains:
  - Checkbox for completion toggle
  - Text span for title
  - Edit button
  - Delete button

### File: `frontend/app.js`
**Core Functions:**

1. **API Communication:**
   - `fetchTodos()`: GET all todos from API
   - `createTodo(title)`: POST new todo to API
   - `updateTodo(id, data)`: PUT update to API
   - `deleteTodo(id)`: DELETE todo from API

2. **DOM Manipulation:**
   - `renderTodos(todos)`: Render all todos to DOM
   - `createTodoElement(todo)`: Create single todo DOM element
   - `clearTodoList()`: Clear existing todo list

3. **Event Handlers:**
   - Form submit: Create new todo
   - Checkbox change: Toggle completion status
   - Edit button click: Enable inline editing
   - Delete button click: Remove todo

4. **Initialization:**
   - Load todos on page load
   - Set up event listeners

**Data Flow:**
```
User Action → Event Handler → API Call → Update DOM → Refresh Display
```

### File: `frontend/styles.css`
**Styling Approach:**

1. **Layout:**
   - Centered container (max-width: 600px)
   - Flexbox for todo items
   - Responsive design (mobile-first)

2. **Color Scheme:**
   - Primary: #4CAF50 (green for actions)
   - Background: #f5f5f5 (light gray)
   - Text: #333 (dark gray)
   - Completed: #999 (muted gray)

3. **Components:**
   - Input fields with border and padding
   - Buttons with hover effects
   - Todo items with alternating backgrounds
   - Completed todos with strikethrough
   - Smooth transitions for interactions

4. **Responsive:**
   - Mobile: Stack elements vertically
   - Desktop: Horizontal layout for actions

---

## 7. Implementation Workflow

### Phase 1: Backend Setup
1. Create project directory structure
2. Set up Python virtual environment
3. Install Flask and Flask-CORS
4. Implement database.py with schema and CRUD operations
5. Implement app.py with API routes
6. Test API endpoints using curl or Postman

### Phase 2: Frontend Development
1. Create HTML structure with semantic elements
2. Implement CSS styling for clean UI
3. Develop JavaScript for API communication
4. Implement DOM manipulation functions
5. Add event handlers for user interactions
6. Test frontend-backend integration

### Phase 3: Testing & Documentation
1. Test all CRUD operations end-to-end
2. Test edge cases (empty input, non-existent IDs)
3. Verify responsive design on different screen sizes
4. Create comprehensive README with:
   - Installation instructions
   - How to run the application
   - API documentation
   - Screenshots (optional)

---

## 8. Running the Application

### Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
Server runs on: `http://localhost:5000`

### Frontend
```bash
cd frontend
python3 -m http.server 8000
```
Open browser: `http://localhost:8000`

---

## 9. Future Enhancement Possibilities

While keeping the current scope simple, here are potential future enhancements:

- **Persistence**: Add due dates and priority levels
- **Filtering**: Filter by completed/pending status
- **Search**: Search todos by title
- **Categories**: Add tags or categories
- **Multi-user**: Add user authentication
- **Database**: Migrate to PostgreSQL for production
- **Deployment**: Deploy to cloud platform (Heroku, AWS, etc.)

---

## 10. Key Benefits of This Architecture

1. **Simplicity**: Minimal dependencies, easy to understand
2. **Separation of Concerns**: Clear backend/frontend separation
3. **RESTful Design**: Standard API patterns
4. **Scalability**: Easy to add features incrementally
5. **Learning-Friendly**: Great for understanding full-stack development
6. **No Build Process**: No webpack, npm build, etc. needed
7. **Fast Development**: Quick to set up and iterate

---

## Summary

This plan provides a complete blueprint for building a simple yet functional todo application. The architecture is straightforward, the technology choices are appropriate for the scope, and the implementation can be completed in a few hours. The application will support all basic CRUD operations with a clean, responsive user interface.