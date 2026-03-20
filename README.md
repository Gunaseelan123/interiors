# Interior & Woodworks Business Website

A full-stack responsive website for an interiors and woodworks business built with React.js, Tailwind CSS, Express.js, and MongoDB.

## Features

- **Auto-sliding Hero Slider**: Infinite loop image carousel with centered heading and WhatsApp contact button
- **Category Gallery**: Display categories with responsive grid layout and navigation
- **Projects Showcase**: Horizontal infinite scrolling gallery
- **About Us**: Company history and team member profiles
- **Contact Page**: Google Maps integration, phone numbers, and email
- **AI Design Finder**: Upload room photos to get AI-generated design suggestions
- **Admin Panel**: Manage categories and upload images (protected routes)

## Tech Stack

### Frontend
- React 18
- Tailwind CSS
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Multer (file uploads)

## Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd interior
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
```

3. Install backend dependencies:
```bash
cd ../backend
npm install
```

4. Create `.env` file in backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/interior-woodworks
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
```

5. Create admin user (run this once in Node.js REPL or create a script):
```javascript
// In backend directory, run: node -e "import('./models/User.js').then(m => { const User = m.default; User.create({ email: 'admin@example.com', password: 'admin123' }).then(() => console.log('Admin created')) })"
```

Or use MongoDB directly:
```javascript
// Connect to MongoDB and run:
db.users.insertOne({
  email: "admin@example.com",
  password: "$2a$10$..." // Use bcrypt to hash password
})
```

## Running the Application

### Start Backend Server
```bash
cd backend
npm start
# or for development with auto-reload
npm run dev
```

The backend server will run on `http://localhost:5000`

### Start Frontend Development Server
```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

## Project Structure

```
interior/
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── App.jsx         # Main app component with routing
│   │   └── main.jsx        # Entry point
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/             # Database configuration
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middleware/         # Auth middleware
│   ├── uploads/            # Uploaded images (created automatically)
│   ├── server.js           # Express server
│   └── package.json
└── README.md
```

## API Endpoints

### Public Endpoints
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `GET /api/categories/:id/images` - Get category images

### Protected Endpoints (Require JWT Token)
- `POST /api/auth/login` - Admin login
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category
- `POST /api/images` - Upload image
- `DELETE /api/images/:id` - Delete image

### AI Endpoint
- `POST /api/ai/generate-design` - Generate design suggestions (placeholder)

## Admin Panel

Access the admin panel at `/admin/login`

Default credentials (change after first login):
- Email: `admin@example.com`
- Password: `admin123`

## Color Scheme

- Primary: `#866C3E` (brown/gold)
- Secondary: `white`

## Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Notes

- Replace placeholder WhatsApp numbers in components with actual numbers
- Update Google Maps embed URL with actual location coordinates
- Configure AI service integration in `backend/routes/ai.js`
- Change JWT_SECRET in production environment
- Ensure MongoDB is running before starting the backend server

## License

ISC







