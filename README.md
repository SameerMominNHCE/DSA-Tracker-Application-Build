# Munna DSA Tracker

A comprehensive DSA practice tracker for coding interview preparation with streak tracking, progress visualization, and problem management.

## Features

- 📊 Dashboard with stats and progress tracking
- 🔥 Streak calendar to track daily progress
- 📝 Personal notes system for each problem
- 🎯 Topic-wise problem organization
- 🔍 Search functionality
- 📱 Responsive glassmorphism UI
- 🚀 Deployment ready for Vercel, Render/Railway, and MongoDB Atlas

## Tech Stack

### Frontend
- React with TypeScript
- TailwindCSS for styling
- Glassmorphism UI design
- Responsive layout for all devices

### Backend (API Structure)
- Node.js with Express.js
- MongoDB with Mongoose
- RESTful API architecture

### Database
- MongoDB for data storage
- Mongoose ODM for schema modeling

## Project Structure

```
munna-dsa-tracker/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── pages/          # Page components
│       ├── hooks/          # Custom React hooks
│       ├── utils/          # Utility functions
│       └── assets/         # Images, icons, etc.
├── server/                 # Node.js backend
│   ├── controllers/        # Request handlers
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   └── config/             # Configuration files
├── README.md
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB instance (local or Atlas)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/munna-dsa-tracker.git
cd munna-dsa-tracker
```

2. Install frontend dependencies:
```bash
cd client
npm install
```

3. Install backend dependencies:
```bash
cd ../server
npm install
```

4. Create environment files:

Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

Create `server/.env`:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### Running the Application

1. Start the backend server:
```bash
cd server
npm run dev
```

2. Start the frontend development server:
```bash
cd ../client
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Deployment

### Frontend Deployment (Vercel)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard:
   - `VITE_API_URL` = Your deployed backend URL
4. Deploy!

### Backend Deployment (Render/Railway)

#### Using Render:
1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `npm run build`
4. Set start command: `npm start`
5. Add environment variables:
   - `MONGODB_URI` = Your MongoDB connection string
   - `JWT_SECRET` = Your secret key
   - `NODE_ENV` = production

#### Using Railway:
1. Install Railway CLI: `npm install -g @railway/cli`
2. Login: `railway login`
3. Initialize project: `railway init`
4. Deploy: `railway up`
5. Set environment variables in Railway dashboard

### Database (MongoDB Atlas)

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Configure network access (add your deployment IPs)
4. Create a database user
5. Get your connection string and add it to your backend environment variables

## Environment Variables

### Frontend (.env)
```env
VITE_API_URL=your_backend_api_url
```

### Backend (.env)
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_for_jwt
NODE_ENV=development_or_production
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Problems
- `GET /api/problems` - Get all problems
- `GET /api/problems/:id` - Get specific problem
- `POST /api/problems` - Create new problem (admin)
- `PUT /api/problems/:id` - Update problem (admin)
- `DELETE /api/problems/:id` - Delete problem (admin)

### Progress
- `GET /api/progress` - Get user progress
- `POST /api/progress` - Mark problem as solved
- `PUT /api/progress/:id` - Update problem notes

### Notes
- `GET /api/notes` - Get all notes
- `POST /api/notes` - Create new note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note

## Database Schema

### User
```javascript
{
  name: String,
  email: String,
  password: String,
  streak: Number,
  lastSolvedDate: Date
}
```

### Problem
```javascript
{
  title: String,
  difficulty: String, // Easy, Medium, Hard
  topic: String,
  problemLink: String,
  solutionLink: String,
  companies: [String]
}
```

### UserProgress
```javascript
{
  userId: ObjectId,
  problemId: ObjectId,
  status: String, // solved, unsolved, attempted
  solvedDate: Date,
  notes: String
}
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Inspired by Striver DSA Sheet
- Built with React, Node.js, and MongoDB
- Glassmorphism design inspired by modern UI trends