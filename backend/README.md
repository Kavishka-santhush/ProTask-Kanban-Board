# ProTask Kanban Board - Backend

RESTful API server for the ProTask Kanban Board application.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/protask-kanban
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

4. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## 📦 Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **dotenv**: Environment variables
- **cors**: Cross-origin resource sharing
- **express-validator**: Input validation

## 🗂️ Project Structure

```
backend/
├── config/
│   └── db.js                 # Database connection
├── controllers/
│   ├── userController.js     # User authentication logic
│   ├── boardController.js    # Board CRUD operations
│   ├── listController.js     # List CRUD operations
│   └── cardController.js     # Card CRUD operations
├── middleware/
│   └── auth.js               # JWT authentication middleware
├── models/
│   ├── User.js               # User schema
│   ├── Board.js              # Board schema
│   ├── List.js               # List schema
│   └── Card.js               # Card schema
├── routes/
│   ├── userRoutes.js         # User routes
│   ├── boardRoutes.js        # Board routes
│   ├── listRoutes.js         # List routes
│   └── cardRoutes.js         # Card routes
├── utils/
│   └── generateToken.js      # JWT token generator
├── .env.example              # Environment variables template
├── .gitignore
├── package.json
├── README.md
└── server.js                 # Entry point
```

## 🔌 API Endpoints

### Authentication Endpoints

#### Register User
```http
POST /api/users/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get User Profile
```http
GET /api/users/profile
Authorization: Bearer <token>
```

### Board Endpoints

#### Create Board
```http
POST /api/boards
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My Project Board"
}
```

#### Get All Boards
```http
GET /api/boards
Authorization: Bearer <token>
```

#### Get Single Board
```http
GET /api/boards/:id
Authorization: Bearer <token>
```

#### Update Board
```http
PUT /api/boards/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Board Title"
}
```

#### Delete Board
```http
DELETE /api/boards/:id
Authorization: Bearer <token>
```

### List Endpoints

#### Create List
```http
POST /api/boards/:boardId/lists
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "To Do"
}
```

#### Update List
```http
PUT /api/lists/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated List Title"
}
```

#### Delete List
```http
DELETE /api/lists/:id
Authorization: Bearer <token>
```

### Card Endpoints

#### Create Card
```http
POST /api/lists/:listId/cards
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Task title",
  "description": "Task description (optional)"
}
```

#### Update Card
```http
PUT /api/cards/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated task title",
  "description": "Updated description"
}
```

#### Delete Card
```http
DELETE /api/cards/:id
Authorization: Bearer <token>
```

#### Move Card
```http
PUT /api/cards/:cardId/move
Authorization: Bearer <token>
Content-Type: application/json

{
  "sourceListId": "list_id_1",
  "destinationListId": "list_id_2",
  "sourceIndex": 0,
  "destinationIndex": 1
}
```

## 🔒 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

Tokens are returned upon successful registration or login and are valid for 30 days.

## 🗄️ Database Models

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Board Model
```javascript
{
  title: String (required),
  owner: ObjectId (ref: User),
  lists: [ObjectId] (ref: List),
  createdAt: Date,
  updatedAt: Date
}
```

### List Model
```javascript
{
  title: String (required),
  board: ObjectId (ref: Board),
  cards: [ObjectId] (ref: Card),
  position: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Card Model
```javascript
{
  title: String (required),
  description: String,
  list: ObjectId (ref: List),
  position: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## 🛡️ Security Features

- Password hashing using bcryptjs (10 salt rounds)
- JWT token-based authentication
- Protected routes with authentication middleware
- Input validation
- CORS enabled for cross-origin requests
- Environment variables for sensitive data

## 🧪 Testing

You can test the API using:
- **Postman**: Import the endpoints and test
- **cURL**: Command-line testing
- **Thunder Client**: VS Code extension

Example cURL request:
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

## 🐛 Error Handling

The API returns appropriate HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `500`: Internal Server Error

Error responses include a message:
```json
{
  "message": "Error description"
}
```

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/protask-kanban |
| JWT_SECRET | Secret key for JWT | (required) |
| NODE_ENV | Environment mode | development |

## 🚀 Deployment

### Heroku Deployment

1. Create a Heroku app:
```bash
heroku create your-app-name
```

2. Set environment variables:
```bash
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set NODE_ENV=production
```

3. Deploy:
```bash
git push heroku main
```

### Other Platforms

The backend can be deployed to:
- Railway
- Render
- DigitalOcean
- AWS
- Google Cloud Platform

## 📄 License

MIT License
