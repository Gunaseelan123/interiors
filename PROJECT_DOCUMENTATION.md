# Interior & Woodworks Business Website - Complete Documentation

## Project Overview

This is a full-stack web application for an interior and woodworks business, featuring a responsive frontend built with React.js and Tailwind CSS, and a backend API built with Express.js and MongoDB. The application includes an admin dashboard for content management and a public-facing website showcasing the business's work.

## Technology Stack

### Frontend
- **React.js 18** - UI framework
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **React Icons** - Icon library
- **Axios** - HTTP client
- **jsPDF** - PDF generation
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Multer** - File uploads
- **Google Gemini AI** - AI image generation
- **bcryptjs** - Password hashing

## Project Structure

```
interior/
├── frontend/
│   ├── src/
│   │   ├── components/          # Reusable React components
│   │   │   ├── Header.jsx       # Navigation header
│   │   │   ├── Slider.jsx       # Hero slider
│   │   │   ├── Category.jsx     # Category grid
│   │   │   ├── Projects.jsx     # Projects gallery
│   │   │   ├── AboutUs.jsx      # About section
│   │   │   ├── ContactUs.jsx    # Contact section
│   │   │   └── FindDesign.jsx   # AI design finder
│   │   ├── pages/               # Page components
│   │   │   ├── Categories.jsx   # All categories page
│   │   │   ├── CategoryDetail.jsx  # Category detail page
│   │   │   ├── AdminLogin.jsx   # Admin login
│   │   │   └── AdminDashboard.jsx   # Admin panel
│   │   ├── services/            # API services
│   │   │   └── api.js           # Axios configuration
│   │   ├── config/              # Configuration
│   │   │   └── constants.js     # Centralized constants
│   │   ├── App.jsx              # Main app component
│   │   └── main.jsx             # Entry point
│   └── package.json
├── backend/
│   ├── routes/                  # API routes
│   │   ├── auth.js             # Authentication
│   │   ├── categories.js       # Category CRUD
│   │   ├── images.js           # Image upload/delete
│   │   └── ai.js               # AI generation
│   ├── models/                 # MongoDB models
│   │   ├── User.js             # Admin user model
│   │   ├── Category.js         # Category model
│   │   └── Image.js            # Image model
│   ├── middleware/             # Express middleware
│   │   └── auth.js             # JWT authentication
│   ├── config/                 # Configuration
│   │   └── database.js         # MongoDB connection
│   ├── uploads/                # Uploaded images
│   ├── scripts/                # Utility scripts
│   │   └── createAdmin.js      # Admin user creation
│   └── server.js               # Express server
└── README.md
```

## Key Features

### Admin Dashboard

1. **Category Management**
   - Create categories with ID prefix (e.g., "SOF" generates "SOF-01", "SOF-02")
   - Edit category name, description, and ID prefix
   - Delete categories (cascades to images)
   - Modal popup for add/edit forms

2. **Image Management**
   - Multiple image upload (drag & drop supported)
   - Sequential ID generation per category
   - Delete individual images
   - Images maintain aspect ratio (no cropping)
   - No watermark in admin panel

3. **PDF Export**
   - Download all category images as PDF
   - Grid layout (2x2 per page)
   - Image IDs displayed on each image

4. **Session Management**
   - 30-day JWT token expiration
   - Automatic logout on token expiry

### Public Website

1. **Navigation**
   - Responsive header with logo and mobile number
   - Desktop horizontal menu
   - Mobile menu slides from right side
   - Smooth scroll to sections

2. **Category Display**
   - Shows only categories with images
   - Grid layout (2 cols mobile, 3-4 cols desktop)
   - Click to view category details

3. **Image Gallery**
   - Responsive grid (2 cols mobile, 3 cols desktop)
   - Click image to open popup modal
   - Watermark always visible (business name + mobile)
   - Image IDs displayed

4. **Projects Section**
   - Horizontal infinite scroll
   - Mixed images from all categories
   - Auto-scrolling animation

5. **AI Design Finder**
   - Upload room photo
   - Generate 3-4 design suggestions using Gemini AI
   - Focus on wood and plywood work

## Workflow

### Admin Workflow

1. **Login**
   - Navigate to `/admin/login`
   - Enter email and password
   - Token stored in localStorage (30-day expiry)

2. **Create Category**
   - Click "+ Add" button
   - Fill form in popup modal:
     - Category Name (required)
     - ID Prefix (required, e.g., "SOF")
     - Description (optional)
   - Submit creates category

3. **Upload Images**
   - Select category from list
   - Click upload area or drag & drop images
   - Images automatically numbered: SOF-01, SOF-02, etc.
   - Multiple images can be uploaded at once

4. **Edit Category**
   - Click edit icon next to category
   - Modify name, prefix, or description in popup
   - Changes reflect immediately

5. **Delete Category/Images**
   - Click delete icon
   - Confirmation required for categories
   - Images delete immediately

6. **Export PDF**
   - Select category with images
   - Click "Download PDF" button
   - PDF generated with grid layout

### User Workflow

1. **Browse Categories**
   - View "Top Category" section on homepage
   - Click "View All" to see all categories
   - Only categories with images are displayed

2. **View Category Images**
   - Click on category card
   - See all images in responsive grid
   - Click image to view in popup modal
   - Watermark visible on all images

3. **Find Design**
   - Scroll to "Find Your Design" section
   - Upload room photo
   - Click "Generate Design Suggestions"
   - View AI-generated designs (3-4 images)

4. **Contact**
   - Click "Contact Us" button or section
   - View location on map
   - Call or WhatsApp via buttons
   - All contact info centralized

## Data Models

### User Model
```javascript
{
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Category Model
```javascript
{
  name: String (required),
  description: String,
  imageUrl: String,
  idPrefix: String (required, uppercase),
  createdAt: Date,
  updatedAt: Date
}
```

### Image Model
```javascript
{
  categoryId: ObjectId (ref: Category),
  imageUrl: String (required),
  name: String,
  displayId: String (e.g., "SOF-01"),
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints

### Public Endpoints

- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `GET /api/categories/:id/images` - Get category images
- `GET /api/categories/images/all` - Get all images (mixed)

### Protected Endpoints (Require JWT)

- `POST /api/auth/login` - Admin login
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category
- `POST /api/images` - Upload images (multiple)
- `DELETE /api/images/:id` - Delete image

### AI Endpoint

- `POST /api/ai/generate-design` - Generate design suggestions

## Configuration

### Environment Variables (Backend)

Create `.env` file in `backend/` directory:

```env
MONGODB_URI=mongodb://localhost:27017/interior-woodworks
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
GEMINI_API_KEY=your-gemini-api-key
```

### Centralized Constants (Frontend)

Edit `frontend/src/config/constants.js` to update:

- **Mobile Number**: Updates everywhere (header, contact, watermark)
- **WhatsApp Number**: Updates all WhatsApp links
- **Business Name**: Updates watermark text
- **Colors**: Primary, secondary, text colors

## Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (local or cloud)
- Gemini API key (optional, for AI features)

### Setup Steps

1. **Clone and Install**
   ```bash
   cd frontend && npm install
   cd ../backend && npm install
   ```

2. **Configure Backend**
   - Create `.env` file in `backend/`
   - Set MongoDB URI and JWT secret
   - Add Gemini API key (optional)

3. **Create Admin User**
   ```bash
   cd backend
   npm run create-admin your-email@example.com your-password
   ```

4. **Start Servers**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run server

   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

5. **Access Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Admin Panel: http://localhost:3000/admin/login

## Color System

All colors are centralized in `frontend/src/config/constants.js`:

```javascript
COLORS = {
  primary: '#866C3E',      // Brown/Gold
  secondary: '#FFFFFF',    // White
  text: {
    primary: '#1F2937',   // Gray-800
    secondary: '#6B7280', // Gray-500
    light: '#9CA3AF',     // Gray-400
    white: '#FFFFFF',
  },
  background: {
    primary: '#FFFFFF',
    secondary: '#F9FAFB', // Gray-50
    dark: '#111827',       // Gray-900
  },
}
```

## Image ID System

- Each category has an `idPrefix` (e.g., "SOF", "WDR")
- Images are automatically numbered: `{prefix}-01`, `{prefix}-02`, etc.
- IDs are unique per category
- Displayed on images in both admin and public views

## Watermark System

- Business name and mobile number displayed on all public images
- Centered, always visible (not on hover)
- Updates automatically when constants change
- Not shown in admin panel

## Responsive Breakpoints

- **Mobile**: < 768px (2 columns for images)
- **Tablet**: 768px - 1024px (3 columns)
- **Desktop**: > 1024px (4 columns)

## Security Features

- JWT authentication for admin routes
- Password hashing with bcrypt
- File type validation for uploads
- CORS enabled for frontend
- Protected API routes

## Future Enhancements

1. Image optimization and compression
2. Cloud storage integration (AWS S3, Cloudinary)
3. Advanced AI image generation
4. Email notifications
5. Analytics dashboard
6. Multi-language support
7. SEO optimization

## Troubleshooting

### Images not displaying
- Check backend server is running
- Verify `uploads/` directory exists
- Check image URLs in database
- Verify CORS settings

### Admin login fails
- Verify admin user exists in database
- Check JWT_SECRET in .env
- Clear localStorage and try again

### PDF generation fails
- Check image URLs are accessible
- Verify jsPDF is installed
- Check browser console for errors

### AI generation not working
- Verify GEMINI_API_KEY in .env
- Check API quota/limits
- Falls back to sample images if API fails

## Support

For issues or questions, refer to:
- README.md for basic setup
- ADMIN_GUIDE.md for admin operations
- This documentation for detailed workflow

---

**Last Updated**: December 2024
**Version**: 1.0.0







