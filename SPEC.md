# Career MyMap - Technical Specification

## 1. Project Overview

**Project Name:** Career MyMap  
**Type:** Full-stack Web Application  
**Core Functionality:** AI-powered career guidance platform that helps students and beginners discover suitable career paths and generate personalized learning roadmaps  
**Target Users:** Students, career switchers, beginners exploring tech careers

---

## 2. Technology Stack

### Frontend
- **Framework:** React.js 18 with Vite
- **Styling:** Custom CSS with CSS Variables
- **State Management:** React Context API
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs

---

## 3. UI/UX Specification

### Color Palette
```css
--primary: #6366f1          /* Indigo - main brand color */
--primary-dark: #4f46e5     /* Darker indigo for hover */
--primary-light: #818cf8    /* Lighter indigo */
--secondary: #f59e0b        /* Amber - accent */
--secondary-dark: #d97706   /* Darker amber */
--success: #10b981          /* Emerald green */
--warning: #f59e0b          /* Amber */
--danger: #ef4444           /* Red */
--dark: #1e1e2e             /* Dark background */
--dark-secondary: #2d2d44  /* Secondary dark */
--light: #f8fafc            /* Light background */
--text-primary: #e2e8f0     /* Primary text on dark */
--text-secondary: #94a3b8  /* Secondary text */
--border: #3d3d5c           /* Border color */
```

### Typography
- **Primary Font:** "Outfit", sans-serif (Google Fonts)
- **Headings:** Outfit, 700 weight
- **Body:** Outfit, 400 weight
- **Font Sizes:**
  - h1: 3rem (48px)
  - h2: 2.25rem (36px)
  - h3: 1.5rem (24px)
  - h4: 1.25rem (20px)
  - body: 1rem (16px)
  - small: 0.875rem (14px)

### Layout
- **Max Container Width:** 1200px
- **Border Radius:** 12px (cards), 8px (buttons), 6px (inputs)
- **Spacing Scale:** 4px base (0.25rem increments)

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

---

## 4. Page Structure

### 4.1 Landing Page (/)
- Hero section with animated gradient background
- Feature cards showcasing platform capabilities
- Testimonials section
- CTA buttons for signup

### 4.2 Authentication Pages
- **Login Page (/login):** Email/password form, "Remember me", forgot password link
- **Signup Page (/signup):** Name, email, password, confirm password, career interests dropdown

### 4.3 Dashboard (/dashboard)
- Welcome message with user name
- Progress overview cards
- Current roadmap preview
- Quick actions

### 4.4 Profile Setup (/profile-setup)
- Multi-step form wizard
- Step 1: Skills input (tags)
- Step 2: Interests selection (checkboxes)
- Step 3: Education level (dropdown)
- Step 4: Career goals (text area)

### 4.5 Career Roadmap (/roadmap)
- Interactive timeline visualization
- Stage cards with expandable details
- Progress tracker
- Milestone markers

### 4.6 Resume Builder (/resume)
- Template selection
- AI-powered content suggestions
- Form inputs for each section
- Export to PDF

### 4.7 Jobs Page (/jobs)
- Job listings with filters
- Company cards
- Save/apply actions
- Internship section

### 4.8 Resources Page (/resources)
- Career guidance articles
- Video content cards
- Motivational quotes
- Category filters

### 4.9 Chatbot Page (/chatbot)
- Chat interface
- Quick question suggestions
- Career advice bot

---

## 5. API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### User Profile
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `PUT /api/users/skills` - Update user skills
- `PUT /api/users/interests` - Update user interests
- `PUT /api/users/progress` - Update learning progress

### Career Roadmap
- `POST /api/roadmap/generate` - Generate AI roadmap
- `GET /api/roadmap/:id` - Get specific roadmap
- `GET /api/roadmap/user/:userId` - Get user's roadmaps

### Jobs
- `GET /api/jobs` - Get job listings (with filters)
- `GET /api/jobs/:id` - Get job details

### Resume
- `POST /api/resume/generate` - Generate AI resume content

---

## 6. Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  skills: [String],
  interests: [String],
  educationLevel: String,
  careerGoals: String,
  careerDomain: String,
  progress: {
    roadmapId: ObjectId,
    completedStages: [Number],
    totalProgress: Number
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Roadmap Model
```javascript
{
  userId: ObjectId,
  domain: String,
  title: String,
  stages: [{
    order: Number,
    title: String,
    description: String,
    duration: String,
    courses: [{
      title: String,
      provider: String,
      url: String
    }],
    certifications: [String],
    projects: [String],
    milestones: [String]
  }],
  createdAt: Date
}
```

### Job Model
```javascript
{
  title: String,
  company: String,
  location: String,
  type: String,
  domain: String,
  description: String,
  requirements: [String],
  applyUrl: String,
  postedAt: Date
}
```

---

## 7. AI Roadmap Generation

The AI roadmap generator will create personalized roadmaps based on:
- User's current skills
- Selected interests
- Education level
- Career domain selection

**Supported Career Domains:**
1. Data Science
2. Web Development
3. AI/Machine Learning Engineering
4. Cybersecurity
5. Product Management
6. Cloud Computing
7. Mobile Development
8. DevOps Engineering

---

## 8. Acceptance Criteria

1. ✅ Users can register and login securely
2. ✅ Users can input skills, interests, and career goals
3. ✅ AI generates personalized career roadmap
4. ✅ Roadmap displays as interactive timeline
5. ✅ Progress tracking updates in dashboard
6. ✅ Resume builder generates content suggestions
7. ✅ Job listings display with filtering
8. ✅ Chatbot responds to career questions
9. ✅ Responsive design works on all devices
10. ✅ Dark theme UI with specified color palette

---

## 9. Project Structure

```
carrermap/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── roadmapController.js
│   │   └── jobController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Roadmap.js
│   │   └── Job.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── roadmapRoutes.js
│   │   └── jobRoutes.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── package.json
└── README.md
```
