# AI-Powered Virtual Interview & Skill Assessment Platform

## 1. Project Description

An AI-powered mock interview platform designed to help candidates prepare for technical interviews through personalized questions, voice-based conversations, coding challenges, and AI-generated performance feedback.

The platform features an AI interviewer named **Natalie**, who interacts with candidates and evaluates their responses to provide feedback and suggestions for improvement.

## 2. Features and Functionality

- **User Authentication:** Secure registration and login with JWT-based authentication.
- **Resume Analysis:** Upload PDF resumes and generate personalized interview questions based on resume information.
- **Personalized Interviews:** Select technical roles and interview difficulty levels.
- **AI Interviewer:** Interact with Natalie through voice or text.
- **Voice Interaction:** Speech-to-Text using AssemblyAI and Text-to-Speech using Murf.ai.
- **Coding Environment:** Solve programming challenges using the integrated Monaco Code Editor.
- **AI Evaluation:** Receive performance scores, feedback, and improvement suggestions.
- **Interview Dashboard:** View previous interviews, scores, and performance history.
- **Responsive Interface:** User-friendly interface for desktop, tablet, and mobile devices.

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT |
| AI Integration | Google Gemini API |
| Speech-to-Text | AssemblyAI |
| Text-to-Speech | Murf.ai |
| Code Editor | Monaco Editor |
| File Upload | Multer |
| Version Control | Git, GitHub |

## 4. Application Architecture

The application follows a client-server architecture.

- **Frontend:** React.js provides the user interface and handles user interactions.
- **Backend:** Node.js and Express.js manage API requests, authentication, interview workflows, and application logic.
- **Database:** MongoDB stores user information and interview history.
- **AI Services:** Google Gemini generates interview questions and evaluates responses.
- **Voice Services:** AssemblyAI handles speech recognition, while Murf.ai generates voice responses.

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


## 5. Setup and Installation

### Prerequisites

- Node.js 20 or above
- npm
- MongoDB or MongoDB Atlas account
- Git
- Google Gemini API key
- AssemblyAI API key
- Murf.ai API key

### Step 1: Clone the Repository

```bash
git clone https://github.com/Isha851/AI-Powered-Virtual-Interview-Skill-Assessment-Platform.git
```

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
cd server
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
NODE_ENV=development
PORT=5000

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

GEMINI_API_KEY=your_gemini_api_key
ASSEMBLYAI_API_KEY=your_assemblyai_api_key
MURF_API_KEY=your_murf_api_key

CLIENT_URL=http://localhost:5173
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Replace the placeholder values with your actual credentials. Never upload API keys or `.env` files to GitHub.

## 6. Running the Application

### Start the Backend

From the `server` directory:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### Start the Frontend

From the `client` directory, open another terminal:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 7. Screenshots and Demonstration

### Interview Role Selection

![Interview Role Selection](screenshots/role-selection.png)

### Interview Difficulty Selection

![Interview Difficulty Selection](screenshots/difficulty-selection.png)

### Live Voice Interview with Natalie

![Voice Interview](screenshots/voice-interview.png)

### Coding Environment

![Coding Environment](screenshots/coding-environment.png)

### AI Feedback and Scorecard

![AI Feedback](screenshots/ai-feedback.png)

### Interview Dashboard

![Interview Dashboard](screenshots/interview-history.png)

## 8. AI Development Experience – Code0

Code0 VS Code Extension was used as an AI-assisted development tool during the development process.

It supported application understanding, component development, backend implementation, debugging, and code improvement.

### Specific Development Activities

**1. React Component Development**

- How Code0 helped: Assisted with developing and understanding reusable React components and frontend layouts.
- Independent verification: Reviewed the component structure and tested the UI in the browser.
- Outcome: Improved component organization and frontend development.

**2. Backend API Development**

- How Code0 helped: Assisted with understanding and implementing REST API functionality using Node.js and Express.js.
- Independent verification: Checked API requests and responses and verified database operations.
- Outcome: Improved understanding of backend API development.

**3. Debugging and Error Resolution**

- How Code0 helped: Assisted in investigating development errors and understanding possible causes.
- Independent verification: Reproduced errors, checked terminal logs, and tested the suggested fixes.
- Outcome: Resolved development issues and improved debugging skills.

**4. AI Integration**

- How Code0 helped: Assisted with understanding the integration of AI services for interview question generation and response evaluation.
- Independent verification: Tested the AI workflows and checked the generated responses.
- Outcome: Improved understanding of integrating external AI services.

**5. Code Review and Refactoring**

- How Code0 helped: Assisted with reviewing code structure and identifying opportunities to improve readability and maintainability.
- Independent verification: Reviewed the suggested changes and checked that existing functionality continued to work.
- Outcome: Improved code organization and maintainability.

*Note: Retain only the Code0 activities you actually performed. Update the verification and outcomes to reflect your real development experience.*

## 9. Testing and Validation

The following major application workflows should be tested:

| Area | Testing |
|---|---|
| Authentication | Registration and login |
| Resume Analysis | PDF upload and processing |
| Interview Setup | Role and difficulty selection |
| AI Questions | Interview question generation |
| Voice Interaction | Speech recognition and voice responses |
| Coding Environment | Code editing and submission |
| AI Evaluation | Feedback and score generation |
| Interview History | Saving and retrieving interview records |

Known limitations should be documented here if any remain.

## Developer

**Isha Damahe**

GitHub: https://github.com/Isha851

Project Repository: https://github.com/Isha851/AI-Powered-Virtual-Interview-Skill-Assessment-Platform
















