# ProTask Kanban Board - Frontend

React-based frontend application for the ProTask Kanban Board.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- Backend API running on `http://localhost:5000`

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📦 Dependencies

### Core Dependencies
- **react**: UI library (v18.2.0)
- **react-dom**: React DOM rendering
- **react-router-dom**: Routing and navigation
- **@reduxjs/toolkit**: State management
- **react-redux**: React bindings for Redux
- **react-beautiful-dnd**: Drag and drop functionality
- **axios**: HTTP client for API requests

### Development Dependencies
- **react-scripts**: Create React App scripts

## 🗂️ Project Structure

```
frontend/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── app/
│   │   └── store.js            # Redux store configuration
│   ├── components/
│   │   ├── Card.js             # Card component with drag-drop
│   │   ├── Card.css
│   │   ├── Header.js           # Navigation header
│   │   ├── Header.css
│   │   ├── List.js             # List (column) component
│   │   ├── List.css
│   │   ├── PrivateRoute.js     # Protected route wrapper
│   │   ├── Spinner.js          # Loading spinner
│   │   └── Spinner.css
│   ├── features/
│   │   ├── auth/
│   │   │   ├── authSlice.js    # Auth Redux slice
│   │   │   └── authService.js  # Auth API calls
│   │   └── boards/
│   │       ├── boardSlice.js   # Board Redux slice
│   │       └── boardService.js # Board API calls
│   ├── pages/
│   │   ├── Login.js            # Login page
│   │   ├── Register.js         # Registration page
│   │   ├── Dashboard.js        # Boards dashboard
│   │   ├── Dashboard.css
│   │   ├── Board.js            # Kanban board view
│   │   ├── Board.css
│   │   └── Auth.css            # Shared auth styles
│   ├── App.js                  # Main app component
│   ├── App.css
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
├── .gitignore
├── package.json
└── README.md
```

## 🎨 Features

### Authentication
- User registration with validation
- Secure login with JWT tokens
- Persistent authentication (localStorage)
- Protected routes

### Dashboard
- View all user boards
- Create new boards
- Navigate to specific boards
- Responsive grid layout

### Kanban Board
- View board with lists and cards
- Create new lists (columns)
- Create new cards (tasks)
- Drag and drop cards within lists
- Drag and drop cards between lists
- Edit card details (title, description)
- Delete cards
- Real-time updates to backend

## 🔄 State Management

The app uses Redux Toolkit for state management with two main slices:

### Auth Slice
- User authentication state
- Login/Register actions
- Token management

### Board Slice
- Boards list
- Current board with lists and cards
- CRUD operations for boards, lists, and cards
- Drag and drop state updates

## 🎯 Component Overview

### Pages

#### Login (`/login`)
- Email and password authentication
- Redirects to dashboard on success
- Link to registration page

#### Register (`/register`)
- User registration form
- Password confirmation
- Redirects to dashboard on success

#### Dashboard (`/dashboard`)
- Displays all user boards
- Create new board modal
- Navigate to board on click

#### Board (`/board/:id`)
- Full Kanban board view
- Lists with cards
- Drag and drop functionality
- Add lists and cards

### Components

#### Header
- Navigation bar
- User info display
- Logout functionality

#### List
- Column in Kanban board
- Contains cards
- Add card functionality
- Droppable area for cards

#### Card
- Task card with title
- Draggable element
- Click to view/edit details
- Modal for editing/deleting

#### PrivateRoute
- Protects authenticated routes
- Redirects to login if not authenticated

#### Spinner
- Loading indicator
- Used during API calls

## 🎨 Styling

The app uses custom CSS with a Trello-inspired design:

### Color Scheme
- Primary Blue: `#026aa7`
- Success Green: `#5aac44`
- Danger Red: `#eb5a46`
- Background: `#f5f6f8`
- Board Background: `#0079bf`
- List Background: `#ebecf0`

### Responsive Design
- Mobile-friendly layouts
- Flexible grid systems
- Scrollable containers

## 🔌 API Integration

The frontend communicates with the backend API using Axios. The proxy is configured in `package.json`:

```json
"proxy": "http://localhost:5000"
```

### API Service Files

#### authService.js
- `register(userData)`: Register new user
- `login(userData)`: Login user
- `logout()`: Clear local storage

#### boardService.js
- `createBoard(boardData, token)`: Create board
- `getBoards(token)`: Get all boards
- `getBoard(boardId, token)`: Get single board
- `createList(boardId, listData, token)`: Create list
- `createCard(listId, cardData, token)`: Create card
- `updateCard(cardId, cardData, token)`: Update card
- `deleteCard(cardId, token)`: Delete card
- `moveCard(moveData, token)`: Move card

## 🎭 Drag and Drop

The app uses `react-beautiful-dnd` for smooth drag and drop:

### Features
- Drag cards within the same list
- Drag cards between different lists
- Visual feedback during dragging
- Optimistic UI updates
- Backend persistence

### Implementation
```javascript
<DragDropContext onDragEnd={onDragEnd}>
  <Droppable droppableId="list-id">
    {(provided) => (
      <div ref={provided.innerRef} {...provided.droppableProps}>
        <Draggable draggableId="card-id" index={0}>
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.draggableProps}
              {...provided.dragHandleProps}
            >
              Card Content
            </div>
          )}
        </Draggable>
      </div>
    )}
  </Droppable>
</DragDropContext>
```

## 🔒 Authentication Flow

1. User registers or logs in
2. Backend returns JWT token
3. Token stored in localStorage
4. Token included in API requests (Authorization header)
5. Protected routes check for token
6. Redirect to login if no token

## 🚀 Deployment

### Netlify

1. Build the app:
```bash
npm run build
```

2. Deploy the `build` folder to Netlify

3. Configure environment variables if needed

4. Update API URL for production

### Vercel

1. Connect GitHub repository
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `build`
3. Deploy

### Other Platforms
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting
- Heroku

## 🧪 Available Scripts

### `npm start`
Runs the app in development mode at `http://localhost:3000`

### `npm run build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner

### `npm run eject`
**Note: this is a one-way operation!**

Ejects from Create React App for full configuration control

## 🐛 Troubleshooting

### Common Issues

#### CORS Errors
- Ensure backend has CORS enabled
- Check proxy configuration in package.json

#### Authentication Issues
- Clear localStorage
- Check token expiration
- Verify backend is running

#### Drag and Drop Not Working
- Check react-beautiful-dnd version compatibility
- Ensure proper Droppable/Draggable structure

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎓 Learning Resources

- [React Documentation](https://react.dev/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Router Documentation](https://reactrouter.com/)
- [react-beautiful-dnd Documentation](https://github.com/atlassian/react-beautiful-dnd)

## 📄 License

MIT License
