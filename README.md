# ProTask Kanban Board

A full-stack, real-time project management application inspired by Trello, built with the MERN stack (MongoDB, Express.js, React, Node.js).

## 🚀 Features

- **User Authentication**: Secure JWT-based registration and login
- **Board Management**: Create and manage multiple Kanban boards
- **List Management**: Organize tasks into customizable lists (columns)
- **Card Management**: Create, edit, and delete task cards
- **Drag & Drop**: Smooth drag-and-drop functionality for cards between lists
- **Real-time Updates**: Immediate persistence of all changes to the database
- **Responsive Design**: Modern, clean UI inspired by Trello

## 📋 Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **react-beautiful-dnd** - Drag and drop functionality
- **Axios** - HTTP client

## 📁 Project Structure

```
MERN/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── userController.js
│   │   ├── boardController.js
│   │   ├── listController.js
│   │   └── cardController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Board.js
│   │   ├── List.js
│   │   └── Card.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── boardRoutes.js
│   │   ├── listRoutes.js
│   │   └── cardRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── app/
    │   │   └── store.js
    │   ├── components/
    │   │   ├── Card.js
    │   │   ├── Card.css
    │   │   ├── Header.js
    │   │   ├── Header.css
    │   │   ├── List.js
    │   │   ├── List.css
    │   │   ├── PrivateRoute.js
    │   │   ├── Spinner.js
    │   │   └── Spinner.css
    │   ├── features/
    │   │   ├── auth/
    │   │   │   ├── authSlice.js
    │   │   │   └── authService.js
    │   │   └── boards/
    │   │       ├── boardSlice.js
    │   │       └── boardService.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Dashboard.js
    │   │   ├── Dashboard.css
    │   │   ├── Board.js
    │   │   ├── Board.css
    │   │   └── Auth.css
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    ├── .gitignore
    └── package.json
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/protask-kanban
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

5. Start the backend server:
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🔌 API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (Protected)

### Boards
- `POST /api/boards` - Create a new board (Protected)
- `GET /api/boards` - Get all user boards (Protected)
- `GET /api/boards/:id` - Get single board with lists and cards (Protected)
- `PUT /api/boards/:id` - Update board (Protected)
- `DELETE /api/boards/:id` - Delete board (Protected)

### Lists
- `POST /api/boards/:boardId/lists` - Create a list in a board (Protected)
- `PUT /api/lists/:id` - Update list (Protected)
- `DELETE /api/lists/:id` - Delete list (Protected)

### Cards
- `POST /api/lists/:listId/cards` - Create a card in a list (Protected)
- `PUT /api/cards/:id` - Update card (Protected)
- `DELETE /api/cards/:id` - Delete card (Protected)
- `PUT /api/cards/:cardId/move` - Move card between lists (Protected)

## 🎯 Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Create Board**: Click "Create New Board" on the dashboard
3. **Add Lists**: Click "+ Add a list" to create columns (e.g., To Do, In Progress, Done)
4. **Add Cards**: Click "+ Add a card" within a list to create tasks
5. **Drag & Drop**: Drag cards between lists or reorder within a list
6. **Edit/Delete**: Click on a card to view details, edit, or delete

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected API routes
- Input validation
- CORS enabled

## 🚀 Deployment

### Backend Deployment (Example: Heroku)
1. Create a Heroku app
2. Set environment variables
3. Deploy using Git or GitHub integration

### Frontend Deployment (Example: Netlify/Vercel)
1. Build the production version: `npm run build`
2. Deploy the `build` folder
3. Update API URL in production

## 📝 Database Schema

### User
- name (String)
- email (String, unique)
- password (String, hashed)

### Board
- title (String)
- owner (ObjectId, ref: User)
- lists (Array of ObjectId, ref: List)

### List
- title (String)
- board (ObjectId, ref: Board)
- cards (Array of ObjectId, ref: Card)
- position (Number)

### Card
- title (String)
- description (String, optional)
- list (ObjectId, ref: List)
- position (Number)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ using the MERN stack

## 🙏 Acknowledgments

- Inspired by Trello
- Built with modern web technologies
- Special thanks to the open-source community
