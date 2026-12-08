Live Reviews – Real-Time Review Management Application



.env //
PORT=5000
MONGODB_URI=
CLIENT_URL=http://localhost:5173





A full-stack web application that allows users to create, view, edit, and delete reviews. The application uses Socket.IO to provide real-time updates across multiple connected clients without requiring a page refresh.

1. Problem Statement

The objective of this project is to develop a review management application with real-time communication.

Users can manage reviews through a simple interface, while changes made by one user are automatically reflected for other connected users.

The application provides basic CRUD functionality and uses WebSocket communication through Socket.IO for real-time synchronization.

2. Technology Stack

Frontend
- React.js
- Vite
- React Router DOM
- Axios
- Socket.IO Client
- CSS

Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- dotenv
- CORS

3. Features

Review Management (CRUD)

- Create Review: Add a new review with a title and content.
- View Reviews: Display all available reviews in a table.
- Edit Review:Update the title and content of an existing review.
- Delete Review:Remove an existing review.

Review Table

The reviews are displayed in a table containing six columns:

| Column | Description |
|---|---|
| # | Sequential review number |
| Title | Review title |
| Content | Review description |
| Date-time | Review creation date and time |
| Edit | Edit an existing review |
| Delete | Delete a review |

The latest reviews are displayed first.

Real-Time Updates

Socket.IO is used to synchronize review changes across connected clients.

- New reviews are broadcast to connected clients.
- Updated reviews are reflected automatically.
- Deleted reviews are removed from connected clients.
- Changes are displayed without manually refreshing the page.

Additional Functionality

- Form validation.
- Reset form fields.
- Cancel review creation or editing.
- Loading and error handling.
- Responsive user interface.

4. Project Structure

text
solvative-review-app/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Review.js
│   ├── controllers/
│   │   └── reviewController.js
│   ├── routes/
│   │   └── reviewRoutes.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
├── .gitignore
├── AI_USAGE_LOG.md
└── README.md


5. Getting Started

Follow these steps to run the application locally.

Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

Step 1: Clone the Repository

bash
git clone YOUR_GITHUB_REPOSITORY_URL


Navigate to the project directory:

bash
cd solvative-review-app


Step 2: Backend Setup

Navigate to the backend folder:

bash
cd backend


Install the dependencies:

bash
npm install


Create a `.env` file inside the backend folder.

Add the following configuration:

env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173


Replace `your_mongodb_connection_string` with your actual MongoDB connection string.

Start the backend development server:

bash
npm run dev


The backend server will run at:

`http://localhost:5000`

### Step 3: Frontend Setup

Open another terminal in VS Code.

Navigate to the frontend folder:

bash
cd frontend


Install dependencies:

bash
npm install


Start the React development server:

bash
npm run dev


The frontend will be available at:

`http://localhost:5173`

6. API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/reviews` | Fetch all reviews |
| GET | `/api/reviews/:id` | Fetch a single review |
| POST | `/api/reviews` | Create a new review |
| PUT | `/api/reviews/:id` | Update an existing review |
| DELETE | `/api/reviews/:id` | Delete a review |

Example Review Object

json
{
  "title": "Application Experience",
  "content": "The application is easy to use."
}


7. Socket.IO Events

The application uses Socket.IO for real-time communication.

| Event | Description |
|---|---|
| `review_created` | Triggered when a new review is created |
| `review_updated` | Triggered when an existing review is updated |
| `review_deleted` | Triggered when a review is deleted |

Connected clients listen for these events and update their review lists automatically.

8. How to Test Real-Time Updates

1. Start both the backend and frontend servers.
2. Open the application in two separate browser windows.
3. Create a new review in the first window.
4. Check the second window. The new review should appear automatically.
5. Edit a review in either window.
6. Verify that the changes appear in the other window.
7. Delete a review and verify that it disappears from both windows.

No manual page refresh should be required.

9. Assignment Requirements

The project focuses on the following requirements:

- Full-stack application development.
- REST API implementation.
- CRUD operations.
- MongoDB database integration.
- WebSocket communication using Socket.IO.
- Real-time synchronization between connected clients.
- Clean and maintainable code structure.
- Frontend and backend integration.

10. Author

Manish Kumar

- LinkedIn: [Manish Kumar](http://www.linkedin.com/in/manish-kumar-875032231)
- GitHub: [manish-kumar-7](https://github.com/manish-kumar-7)



Developed as part of the **Solvative Full Stack Software Developer Intern – 2026 Practical Assignment**.