# AI-Powered Virtual Interview & Skill Assessment Platform 🚀

An AI-powered full-stack mock interview platform designed to simulate real-world technical interviews through personalized questions, voice-based conversations, coding challenges, resume analysis, and intelligent performance evaluation.

The platform features an AI interviewer named **Natalie**, who interacts with candidates, evaluates their responses, and provides instant feedback to help them improve their interview skills.

---

## 🌟 Key Features

### 🔐 1. User Authentication
- Secure user registration and login.
- JWT-based authentication.
- Protected routes and user-specific interview history.

### 📄 2. Resume Analysis
- Upload resumes in PDF format.
- Extract relevant information from uploaded resumes.
- Generate personalized interview questions based on resume content.
- Identify relevant skills and experience.

### 🎯 3. Personalized Mock Interviews
- Role-based interviews for different technical positions.
- Select interview difficulty levels.
- Generate dynamic interview questions using Google Gemini AI.
- Simulate real-world interview scenarios with AI interviewer Natalie.

### 🎤 4. Voice-Based Interview
- Interactive voice conversations with the AI interviewer.
- Speech-to-Text using AssemblyAI.
- Text-to-Speech using Murf.ai.
- Realistic conversational interview experience.

### 💻 5. Live Coding Environment
- Integrated Monaco Code Editor.
- Solve programming questions during interviews.
- Submit code for AI-powered evaluation.
- Receive feedback on coding solutions.

### 🧠 6. AI-Powered Evaluation
- Evaluate technical and behavioral responses.
- Generate performance scores.
- Provide detailed feedback and improvement suggestions.
- Identify strengths and weaknesses.

### 📊 7. Interview History & Dashboard
- Save completed interview sessions.
- View previous interview attempts.
- Track interview scores and feedback.
- Delete interview history when required.

### 📱 8. Responsive Interface
- Modern and user-friendly interface.
- Responsive design for desktop, tablet, and mobile devices.

---

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite 6, React Router 7 |
| Styling / UI | CSS |
| Backend | Node.js 20, Express 5 |
| Database | MongoDB 7, Mongoose 9 |
| Authentication | JWT |
| AI Integration | Google Gemini API |
| Speech-to-Text | AssemblyAI |
| Text-to-Speech | Murf.ai |
| Code Editor | Monaco Editor |
| File Upload | Multer |
| Notifications | React Hot Toast |
| Version Control | Git, GitHub |

---

## 🏗️ Application Architecture

The application follows a client-server architecture with separate frontend and backend layers.

### Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Node.js / Express API]
    C --> D[JWT Authentication]
    C --> E[Application Services]
    E --> F[(MongoDB Database)]
    E --> G[Google Gemini AI]
    E --> H[AssemblyAI]
    E --> I[Murf.ai]
    E --> J[Resume Processing]
    E --> K[Code Evaluation]
    G --> L[Interview Feedback]
    H --> L
    I --> M[AI Voice Response]
    K --> L
    L --> B
```

### Architecture Components

**1. Frontend Layer**
- Built using React and Vite.
- Provides authentication, resume upload, interview setup, voice interaction, coding environment, and feedback pages.
- Communicates with backend APIs.

**2. Backend Layer**
- Developed using Node.js and Express.js.
- Handles authentication, interview management, resume processing, and API requests.
- Uses controllers, routes, middleware, and services for modular development.

**3. Database Layer**
- MongoDB stores user information, resume details, and interview history.
- Mongoose manages database schemas and operations.

**4. AI Integration Layer**
- Google Gemini generates interview questions and evaluates candidate responses.
- AssemblyAI converts speech into text.
- Murf.ai generates AI voice responses for Natalie.

---

## 📁 Project Structure

```text
AI-Powered-Virtual-Interview-Skill-Assessment-Platform/
│
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   │
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── main.jsx
│       │
│       ├── components/
│       │   ├── AudioPlayer/
│       │   ├── CodeEditor/
│       │   ├── ConversationalMic/
│       │   ├── InterviewCard/
│       │   ├── Navbar/
│       │   ├── ProtectedRoute/
│       │   └── ScoreCard/
│       │
│       ├── constants/
│       ├── context/
│       ├── pages/
│       │   ├── FeedbackPage/
│       │   ├── HistoryPage/
│       │   ├── HomePage/
│       │   ├── InterviewPage/
│       │   └── InterviewSetupPage/
│       │
│       └── services/
│           ├── api.js
│           ├── authService.js
│           ├── historyService.js
│           └── interviewService.js
│
├── server/
│   ├── package.json
│   ├── server.js
│   │
│   └── src/
│       ├── app.js
│       ├── config/
│       ├── constants/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       └── utils/
│
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run the application locally.

### Prerequisites

Install the following before starting:

- Node.js 20 or above
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git
- Google Gemini API Key
- AssemblyAI API Key
- Murf.ai API Key

### Step 1: Clone the Repository

```bash
git clone https://github.com/Isha851/AI-Powered-Virtual-Interview-Skill-Assessment-Platform.git
```

Navigate to the project directory:

```bash
cd AI-Powered-Virtual-Interview-Skill-Assessment-Platform
```

### Step 2: Install Frontend Dependencies

```bash
cd client
npm install
```

### Step 3: Install Backend Dependencies

Open another terminal:

```bash
cd AI-Powered-Virtual-Interview-Skill-Assessment-Platform/server
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the `server` directory.

**server/.env**

```env
NODE_ENV=development
PORT=5000

MONGO_URI=mongodb://localhost:27017/ai-mock-interview

JWT_SECRET=your_super_secret_jwt_key

GEMINI_API_KEY=your_gemini_api_key

ASSEMBLYAI_API_KEY=your_assemblyai_api_key

MURF_API_KEY=your_murf_api_key

CLIENT_URL=http://localhost:5173

GITHUB_CLIENT_ID=your_github_client_id

GITHUB_CLIENT_SECRET=your_github_client_secret

GITHUB_CALLBACK_URL=http://localhost:5000/api/auth/github/callback
```

Create another `.env` file inside the `client` directory.

**client/.env**

```env
VITE_API_URL=http://localhost:5000/api
```

Replace the placeholder values with your actual API credentials.

**Important:** Never upload `.env` files or API keys to GitHub.

### Step 5: Start the Backend Server

From the server directory:

```bash
npm run dev
```

Backend server:

```text
http://localhost:5000
```

### Step 6: Start the Frontend Application

From the client directory, open another terminal:

```bash
npm run dev
```

Frontend application:

```text
http://localhost:5173
```

---

## ▶️ How to Use the Application

1. Open the application in your browser.
2. Register a new account or log in.
3. Upload your resume in PDF format.
4. Select your preferred interview role and difficulty level.
5. Start the mock interview with Natalie.
6. Answer questions using voice or the available interaction interface.
7. Solve coding challenges using the integrated Monaco Editor.
8. Submit your answers for AI evaluation.
9. Receive performance scores, feedback, and improvement suggestions.
10. Review your previous interview sessions in the interview history section.

---

## 🔌 API Endpoints

The backend provides REST APIs for authentication, interviews, and interview history.

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | User login | No |
| POST | `/api/interview/start` | Start a new interview | Yes |
| POST | `/api/interview/:id/speak` | Submit voice answer | Yes |
| POST | `/api/interview/:id/code` | Submit coding solution | Yes |
| POST | `/api/interview/:id/end` | End an interview | Yes |
| GET | `/api/history` | Retrieve interview history | Yes |
| DELETE | `/api/history/:id` | Delete an interview record | Yes |

---

## 🤖 AI Workflow

The platform integrates multiple AI services to deliver an interactive interview experience.

**Step 1: Resume Analysis**

The candidate uploads a resume. The application extracts relevant information and uses it to personalize interview questions.

**Step 2: Question Generation**

Google Gemini AI generates role-specific and difficulty-based interview questions.

**Step 3: Voice Interaction**

- AssemblyAI converts the candidate's spoken response into text.
- Google Gemini evaluates the response.
- Murf.ai generates a spoken response for the AI interviewer Natalie.

**Step 4: Coding Evaluation**

The candidate solves programming questions using Monaco Editor. Submitted solutions are processed through the AI evaluation workflow.

**Step 5: Feedback Generation**

The platform generates interview scores, performance feedback, and suggestions for improvement.

**Step 6: Interview History**

Completed interview sessions and their associated results are saved in MongoDB for future reference.

---

## 🤖 AI Development Experience – Code0

During the development of this project, I used Code0 as an AI-assisted development tool to support different stages of the software development process.

Code0 helped me explore implementation approaches, improve code structure, understand errors, and accelerate development.

### Specific Tasks Performed Using Code0

1. **React Component Development:** Used Code0 to assist with developing and improving reusable React components and frontend layouts.

2. **Backend API Implementation:** Used Code0 to help implement and understand REST API endpoints using Node.js and Express.js.

3. **Debugging and Error Resolution:** Used Code0 to investigate development errors, understand their root causes, and identify possible solutions.

4. **AI Integration:** Used Code0 to assist with understanding and implementing AI-related workflows, including interview question generation and response evaluation.

5. **Code Review and Optimization:** Used Code0 to review code structure, improve readability, and make the application more modular and maintainable.

### My Experience Using Code0

Using Code0 helped me understand how AI coding assistants can support real-world software development.

I used AI suggestions as development assistance, reviewed the generated code, made necessary modifications, and tested the implementation to understand how different components worked together.

This experience improved my understanding of AI-assisted development, debugging, problem-solving, and code maintainability.

---

## 📸 Screenshots and Demonstration

### 1. Home Page and Interview Selection

Users can select their preferred technical interview role.

![Home Page](screenshots/role-selection.png)

### 2. Interview Difficulty Selection

Users can choose Starter, Standard, or Advanced difficulty.

![Interview Setup](screenshots/difficulty-selection.png)

### 3. Live Voice Interview with Natalie

Candidates can interact with Natalie using voice or text.

![Voice Interview](screenshots/voice-interview.png)

### 4. Coding Environment

Candidates can solve programming challenges using the integrated code editor.

![Coding Environment](screenshots/coding-environment.png)

### 5. AI Feedback and Scorecard

Candidates receive AI-generated scores and personalized feedback.

![AI Feedback](screenshots/ai-feedback.png)

### 6. Interview History and Dashboard

Users can track their interview statistics and review recent attempts.

![Interview History](screenshots/interview-history.png)



---

## ☁️ Deployment

The application uses separate deployment environments for the frontend, backend, and database.

| Component | Deployment Platform |
|---|---|
| Frontend | Vercel / Netlify |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |

### Frontend Deployment

1. Connect the GitHub repository to Vercel or Netlify.
2. Set the frontend root directory to `client`.
3. Configure the environment variable:

```env
VITE_API_URL=https://your-backend-url/api
```

4. Build and deploy the frontend.

### Backend Deployment

1. Connect the GitHub repository to Render.
2. Set the backend root directory to `server`.
3. Configure the build command:

```bash
npm install
```

4. Configure the start command:

```bash
npm start
```

5. Add the required environment variables in the Render dashboard.
6. Deploy the backend.

### Database Deployment

1. Create a MongoDB Atlas cluster.
2. Configure database access.
3. Copy the MongoDB connection string.
4. Add the connection string to the backend environment variables as `MONGO_URI`.

---

## 🧪 Testing

The application can be tested through the following functional areas:

| Test Area | Test Scenario |
|---|---|
| Authentication | Register, login, and protected route access |
| Resume Upload | Upload and process a PDF resume |
| Interview Setup | Select role and difficulty |
| AI Questions | Generate personalized interview questions |
| Voice Interaction | Test speech recognition and voice responses |
| Code Editor | Write and submit coding solutions |
| AI Evaluation | Generate feedback and performance scores |
| Interview History | Retrieve and delete previous sessions |

Run the project's configured test scripts using:

```bash
npm test
```

Execute this command in the relevant frontend or backend directory if the corresponding test script is configured in its `package.json`.

---

## 🛠️ Troubleshooting

| Problem | Possible Solution |
|---|---|
| MongoDB connection error | Verify the MongoDB connection string and database availability. |
| Invalid API key | Check the API credentials in the backend `.env` file. |
| CORS error | Verify frontend and backend origins in the server configuration. |
| Microphone not working | Allow microphone permissions in your browser. |
| Voice transcription failure | Check AssemblyAI credentials and network connectivity. |
| AI interviewer not responding | Verify the Gemini API key and backend logs. |
| Text-to-Speech failure | Verify the Murf.ai API key and service availability. |
| Code editor not loading | Check Monaco Editor dependencies and browser console errors. |
| Interview history not saving | Verify authentication and MongoDB connectivity. |

---

## 🚀 Future Enhancements

The following features are planned for future development:

- Multi-language interview support.
- Video-based interview recording.
- Advanced performance analytics and progress tracking.
- Company-specific interview templates.
- Real-time collaborative mock interviews.
- LinkedIn and job-platform integration.
- Mobile application using React Native.
- Interview recording and playback.

---

## 👩‍💻 Developer

**Isha Damahe**

GitHub: [Isha851](https://github.com/Isha851)

Project Repository: [AI-Powered Virtual Interview & Skill Assessment Platform](https://github.com/Isha851/AI-Powered-Virtual-Interview-Skill-Assessment-Platform)

---

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ to help candidates practice, prepare, and improve their interview skills using Artificial Intelligence.**
