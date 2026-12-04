# Quiz It

A topic-based quiz and practice application built with React, Node.js, Express, and MongoDB. Users can configure multiple-choice quizzes by topic, difficulty, question count, and timer settings. Quiz It can request question sets from the Gemini API, run the quiz in the browser, calculate results, and provide performance history to registered users.

## Features

- **Topic-based quizzes:** Enter a subject or choose from the suggested topics on the home page.
- **Quiz configuration:** Select Easy, Medium, or Hard difficulty, choose 1–20 questions, and configure an individual or collective timer.
- **Question generation:** The backend sends the selected topic, difficulty, and question count to the Gemini API and requests a structured JSON response.
- **Question validation:** The server checks the generated question set, including the requested question count and the four answer options for each question.
- **Timed quiz interface:** Displays one question at a time, records selected answers, and tracks quiz progress and time.
- **Result review:** Shows the score, percentage, time taken, and answer-by-answer review after a quiz is completed.
- **User accounts:** Supports registration, login, profile updates, password changes, and account deletion.
- **Quiz history and analytics:** Registered users can view saved attempts, topic distribution, accuracy trends, and performance summaries.
- **Theme support:** Includes light and dark appearance modes.
- **Responsive interface:** Uses responsive layouts for different screen sizes.

## Application Flow

1. The user enters a topic on the home page or selects a suggested topic.
2. The selected topic is saved in browser local storage and the application opens the quiz page.
3. The user selects the difficulty, number of questions, timer type, and timer duration.
4. The quiz page requests questions. For the Gemini path, the frontend sends the quiz settings to the Express API.
5. The backend sends a prompt and JSON response schema to Gemini, parses the response, validates the questions, and returns them to the frontend.
6. The user answers the questions. The frontend tracks answers, progress, and timer state.
7. At the end of the quiz, the frontend calculates the score and displays the result review.
8. When the user is logged in, the completed attempt is sent to the backend and saved in MongoDB. Saved attempts are used by the Results dashboard.

## Technology Stack

### Frontend

- **React 19** – component-based user interface.
- **Vite 6** – frontend development server and production build tool.
- **React Router DOM** – client-side page routing.
- **Tailwind CSS** – utility-based styling and responsive layouts.
- **React Bootstrap / Bootstrap** – additional interface components and styles.
- **Axios** – HTTP requests to the backend.
- **Recharts** – charts on the performance dashboard.
- **React Icons, Lucide React, and Heroicons** – interface icons.

### Backend

- **Node.js** – JavaScript runtime for the server.
- **Express 4** – HTTP server, API routes, and middleware.
- **Mongoose 8** – MongoDB connection, schemas, and document operations.
- **bcryptjs** – password hashing and password comparison.
- **JSON Web Token (JWT)** – authentication tokens for protected routes.
- **express-validator** – validation of registration and login input.
- **dotenv** – loads server configuration from environment variables.
- **Gemini API** – question generation. The backend calls the Gemini REST API using Node.js's built-in `fetch` function.

### Database

- **MongoDB** stores user account records and completed quiz results.
- **Mongoose** defines the user and result schemas and handles database operations.

## Repository Structure

```text
Quiz-It/
├── Client/
│   ├── public/                    # Static images and public assets
│   ├── src/
│   │   ├── assets/                 # Charts, modals, result cards, and visual assets
│   │   ├── Components/
│   │   │   ├── Header/             # Main navigation and theme toggle
│   │   │   ├── Footer/             # Footer content
│   │   │   └── Pages/
│   │   │       ├── Home.jsx        # Topic entry and suggested topics
│   │   │       ├── About.jsx       # Application information
│   │   │       ├── Help.jsx        # Help and support information
│   │   │       ├── HowToPlay.jsx   # Quiz instructions
│   │   │       ├── Quiz/           # Configuration, quiz session, and immediate results
│   │   │       ├── Results/        # Saved quiz history and analytics
│   │   │       ├── Account/        # Profile, statistics, achievements, and settings
│   │   │       └── Authentication/ # Login and signup pages
│   │   ├── data/
│   │   │   └── localQuestions.js   # Local sample questions used for testing
│   │   ├── App.jsx                 # Routes, shared layouts, and theme state
│   │   ├── main.jsx                # React application entry point
│   │   └── index.css               # Global styles and Tailwind directives
│   ├── .env                       # Local frontend environment variables (create locally)
│   └── package.json
│
├── Server/
│   ├── Middleware/
│   │   └── fetchuser.js            # JWT verification for protected routes
│   ├── models/
│   │   ├── SignUpSchema.js         # User document schema
│   │   └── ResultSchema.js         # Completed quiz result schema
│   ├── routes/
│   │   ├── auth.js                 # Registration, login, and account operations
│   │   ├── quiz.js                 # Gemini question generation endpoint
│   │   └── results.js              # Saving and retrieving quiz results
│   ├── new.js                      # Express server and MongoDB connection
│   ├── .env                        # Local server environment variables (create locally)
│   └── package.json
│
├── package.json                   # Root scripts for running frontend and backend
└── README.md
```

## Requirements

- **Node.js 18 or newer** (the backend uses the built-in `fetch` API).
- npm.
- A MongoDB database, such as MongoDB Atlas or a local MongoDB instance.
- A Gemini API key for question generation through Gemini.

## Setup and Installation

### 1. Clone the repository

```bash
git clone https://github.com/TaherMhowwala/Quiz-It.git
cd Quiz-It
```

### 2. Install dependencies

Run these commands from the project root:

```bash
npm install
npm install --prefix Client
npm install --prefix Server
```

The root package installs `concurrently`, which is used to start the client and server together. The Client and Server each have their own dependencies.

### 3. Configure the backend environment

Create a file named `Server/.env`:

```env
PORT=4000
MONGODB_URL=mongodb+srv://<username>:<password>@<cluster-host>
JWT_SECRET=replace_with_a_long_random_secret
GEMINI_API_KEY=your_gemini_api_key

# Optional: comma-separated Gemini model names.
# If omitted, the model sequence defined in Server/routes/quiz.js is used.
GEMINI_MODELS=gemini-3.8-flash,gemini-3.6-flash,gemini-3.5-flash-lite

# Optional: additional frontend origins allowed by CORS.
CORS_ORIGINS=http://localhost:5173
```

`MONGODB_URL` should contain your MongoDB connection URI. The server appends `/UserDetails` as the database name when connecting.

### 4. Configure the frontend environment

Create a file named `Client/.env`:

```env
VITE_API_URL=http://localhost:4000
VITE_SUPPORT_EMAIL=
```

`VITE_API_URL` tells the React application where the backend API is running. `VITE_SUPPORT_EMAIL` is optional and is used for the support contact shown in the interface.

**Keep `GEMINI_API_KEY` in `Server/.env` only.** Do not place private API keys or database credentials in the Client environment file. Variables prefixed with `VITE_` are included in the browser build and must not contain secrets.

### 5. Start the application

From the project root, run:

```bash
npm run dev
```

The root development script starts both services using `concurrently`:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`

You can also start them separately in two terminals.

**Terminal 1 – Backend**

```bash
cd Server
npm start
```

**Terminal 2 – Frontend**

```bash
cd Client
npm run dev
```

The backend root route can be checked at `http://localhost:4000/`. It responds with `Backend is running!` when the server is available.

## Available Scripts

### Root directory

| Command | Description |
|---|---|
| `npm run dev` | Starts the frontend and backend together. |
| `npm run frontend` | Starts the Vite frontend. |
| `npm run backend` | Starts the Express backend through the Server package script. |

### Client directory

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates the production frontend build in `Client/dist`. |
| `npm run preview` | Serves the production build locally for preview. |
| `npm run lint` | Runs ESLint on the frontend source. |

### Server directory

| Command | Description |
|---|---|
| `npm start` | Starts the backend using Nodemon. |

## Backend API Overview

The Express server mounts three route groups: `/user`, `/quiz`, and `/results`.

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| `POST` | `/user/createuser` | Validates and creates a user account. | No |
| `POST` | `/user/checkuser` | Verifies login credentials and returns a JWT. | No |
| `POST` | `/user/getuser` | Retrieves the authenticated user's profile. | Yes |
| `PUT` | `/user/updateuser` | Updates profile information. | Yes |
| `PUT` | `/user/updatepassword` | Changes the account password. | Yes |
| `DELETE` | `/user/deleteaccount` | Deletes the account and its associated quiz results. | Yes |
| `POST` | `/quiz/generate` | Requests and validates a quiz question set. | No |
| `GET` | `/results/GetUserResults` | Retrieves the authenticated user's saved quiz attempts. | Yes |
| `POST` | `/results/SaveQuizResults` | Saves a completed quiz attempt. | Yes |
| `DELETE` | `/results/ClearUserResults` | Deletes the authenticated user's saved quiz results. | Yes |

Protected routes expect the JWT in the `auth-token` request header. The `fetchuser.js` middleware verifies the token and makes the user ID available to the route handler.

## Question Generation and Response Format

For the Gemini generation path, the frontend sends the topic, difficulty, and requested question count to `POST /quiz/generate`. The backend:

1. Validates the topic, difficulty, and question count.
2. Builds a prompt using those values.
3. Sends the prompt and a JSON response schema to the Gemini REST API.
4. Extracts the generated text and parses it as JSON.
5. Checks that the requested number of questions was returned and that each question has four non-empty options and a correct answer matching one of those options.
6. Returns the validated question array to the frontend.

Each question is expected to use this structure:

```json
{
  "id": 1,
  "text": "Question text",
  "options": [
    "Option A",
    "Option B",
    "Option C",
    "Option D"
  ],
  "correctAnswer": "Option A"
}
```

The backend includes retry handling and can try other configured models when certain requests fail. The Gemini API key is read on the server; the browser does not call Gemini directly.

## Data Stored in MongoDB

The application uses two Mongoose models:

- **UserDetails:** Stores a user's name, email, password hash, profile bio, account creation date, and avatar image URL.
- **Results:** Stores the user reference, quiz date, topic, difficulty, time taken, score, total question count, percentage, and question-level answer review data.

Passwords are hashed with `bcryptjs` before being stored. Quiz results are saved for authenticated users and are retrieved for the Results dashboard.

## Current Development Note

The current source snapshot includes `Client/src/data/localQuestions.js`, which contains five local questions each for **Operating Systems** and **JavaScript**. In `Quiz.jsx`, those local questions are selected for matching topics when the requested question count is five or fewer. Other topics, or requests for more than five questions, use the backend question-generation route.

This local question set is intended for repeatable testing. If it is removed before release, remove the related import and selection logic from `Quiz.jsx` and update the Home page feature description so the documentation matches the released behaviour.

## Security and Configuration Notes

- Do not commit `Server/.env` or `Client/.env`.
- Keep the Gemini API key, MongoDB URI, and JWT secret on the server.
- Use a distinct, strong `JWT_SECRET` outside local development.
- Configure `CORS_ORIGINS` with the deployed frontend origin when hosting the backend outside localhost.
- Do not expose private credentials in frontend code, screenshots, logs, or repository history.

## Contributors

- Taher Mhowwala

