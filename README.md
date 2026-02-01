# Tech V3 - IT Solutions Provider

A modern full-stack web application for Tech V3, showcasing IT services including Website Development, AI Automation, Full Stack Applications, and Cloud Support.

## Tech Stack

- **Frontend**: React, Tailwind CSS, Framer Motion
- **Backend**: FastAPI (Python)
- **Database**: MongoDB
- **Email**: SendGrid

## Features

- Landing page with hero section and services showcase
- Individual service detail pages
- About Us page with team values and statistics
- Contact form with dual email functionality (client + admin notifications)
- MongoDB data storage
- Mobile responsive design
- Smooth animations and transitions

## Setup Instructions

### Prerequisites

- Node.js (v18+)
- Python (v3.11+)
- MongoDB
- SendGrid API key

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd <repo-name>
```

2. **Backend Setup**
```bash
cd backend
pip install -r requirements.txt

# Copy environment file and add your credentials
cp .env.example .env
# Edit .env with your actual credentials
```

3. **Frontend Setup**
```bash
cd frontend
yarn install

# Copy environment file
cp .env.example .env
# Edit .env with your backend URL
```

### Environment Variables

#### Backend (.env)
- `MONGO_URL`: MongoDB connection string
- `DB_NAME`: Database name
- `SENDGRID_API_KEY`: Your SendGrid API key
- `SENDER_EMAIL`: Verified sender email in SendGrid
- `TECHV3_EMAIL`: Email to receive contact form submissions

#### Frontend (.env)
- `REACT_APP_BACKEND_URL`: Backend API URL

### Running the Application

**Backend:**
```bash
cd backend
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

**Frontend:**
```bash
cd frontend
yarn start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
.
├── backend/
│   ├── server.py          # FastAPI application
│   ├── requirements.txt   # Python dependencies
│   └── .env              # Environment variables (not in git)
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── App.js        # Main app component
│   │   └── index.css     # Global styles
│   ├── package.json      # Node dependencies
│   └── .env             # Environment variables (not in git)
└── README.md
```

## API Endpoints

- `GET /api/` - Health check
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact submissions

## Deployment

This application is ready for deployment on platforms like:
- Emergent (recommended)
- Vercel (frontend) + Railway/Render (backend)
- AWS, GCP, Azure

### Important Notes for Deployment

1. Update `REACT_APP_BACKEND_URL` in frontend/.env to your production backend URL
2. Ensure MongoDB is accessible from your deployment environment
3. Verify SendGrid API key has proper permissions
4. All API routes must include `/api` prefix

## Contact

For inquiries: info4techv3@gmail.com

## License

All rights reserved - Tech V3 © 2024