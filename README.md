# Wanderlust

Wanderlust is a full-stack travel listing web application inspired by Airbnb. Users can explore property listings, view listing details, search listings, add new listings, edit or delete listings, and create an account using Sign Up and Log In.

## Features

- View all property listings on the home page
- Search listings by title or location
- View complete details of a single listing
- Add a new listing with title, description, image URL, price, location, and country
- Edit an existing listing
- Delete a listing
- User Sign Up with username, email, and password
- User Log In and Log Out
- Passwords are stored securely using hashing
- Responsive card-based user interface
- Sticky navigation bar and footer

## Technologies Used

### Frontend
- React
- Vite
- JavaScript
- HTML
- CSS

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB
- MongoDB Atlas
- Mongoose

### Authentication and Security
- bcryptjs for password hashing
- JSON Web Token (JWT) for authentication

### Tools and Deployment
- Git and GitHub
- Render
- Visual Studio Code

## Application Architecture

```text
React Frontend
      |
      | HTTP Requests (Fetch API)
      v
Express.js Backend (REST API)
      |
      | Mongoose
      v
MongoDB Atlas Database
```

The React frontend sends requests to the Express backend. The backend processes the requests and communicates with MongoDB Atlas using Mongoose. Listing data and user data are stored in MongoDB.

## Setup and Installation

### Prerequisites

Install the following software:

- Node.js
- npm
- MongoDB or a MongoDB Atlas account
- Git

### Clone the Repository

```bash
git clone https://github.com/manishasalve511/wanderlust-app.git
cd wanderlust-app
```

### Install Backend Dependencies

```bash
npm install
```

### Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

### Environment Variable

Create a `.env` file in the root folder and add your MongoDB connection string:

```env
MONGO_URL=your_mongodb_atlas_connection_string
```

Do not upload the `.env` file to GitHub.

## Instructions to Run the Application

### Start the Backend

Open a terminal in the root folder and run:

```bash
node app.js
```

The backend will run on:

```text
http://localhost:8080
```

### Start the Frontend

Open another terminal and run:

```bash
cd frontend
npm run dev
```

Open the URL shown in the terminal, usually:

```text
http://localhost:5173
```

## API Routes

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/listings` | Get all listings |
| GET | `/api/listings/:id` | Get one listing |
| POST | `/api/listings` | Add a new listing |
| PUT | `/api/listings/:id` | Edit a listing |
| DELETE | `/api/listings/:id` | Delete a listing |
| POST | `/api/signup` | Create a user account |
| POST | `/api/login` | Log in a user |

## Screenshots

### Home Page

![Home Page](screenshots/home.png)

### Listing Details Page

![Listing Details](screenshots/listing-details.png)


## AI Development Experience

I used Code0 as an AI development assistant during the development of this project. Code0 helped me understand errors, plan features, write code step by step, and connect the frontend, backend, and database.

### Specific Tasks Where I Used Code0

1. **React Frontend Development:** Code0 helped me convert the Wanderlust interface into a React application with listing cards, navigation bar, search bar, footer, and listing details page.

2. **Backend API Development:** Code0 helped me create REST API routes in Express.js for getting, adding, editing, and deleting listings.

3. **Frontend and Backend Connection:** Code0 guided me to connect the React frontend with the Express backend using the Fetch API and fix issues related to API URLs.

4. **Authentication System:** Code0 helped me implement Sign Up, Log In, and Log Out functionality using bcryptjs for password hashing and JWT for authentication.

5. **Database and Deployment:** Code0 guided me through MongoDB Atlas setup, GitHub repository creation, pushing the code to GitHub, and preparing the project for deployment on Render.

Using Code0 improved my development speed and helped me understand how a complete full-stack application works.