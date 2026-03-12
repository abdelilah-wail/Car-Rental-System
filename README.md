# Car Rental Application

A full-stack web application for car rental services built with React and Node.js. Users can browse, book, and manage car rentals, while car owners can manage their fleet and bookings.

## Features

### User Features
- Browse available cars with detailed information
- Search and filter cars
- Book cars for specific dates
- View booking history
- User authentication and profile management

### Owner Features
- Add and manage cars in the fleet
- View and manage incoming bookings
- Upload car images
- Dashboard for business analytics

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── context/        # Context API for state management
│   │   ├── assets/         # Static assets
│   │   └── App.jsx         # Main app component
│   └── package.json
│
├── server/                 # Node.js Express backend
│   ├── controllers/        # Route controllers
│   ├── models/             # Database schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── configs/            # Configuration files
│   └── server.js           # Main server file
│
└── .gitignore             # Git ignore rules
```

## Tech Stack

**Frontend:**
- React with Vite
- ESLint for code quality

**Backend:**
- Node.js with Express
- MongoDB (based on models structure)
- ImageKit for image uploads

**Other:**
- JWT for authentication
- Multer for file uploads

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB database
- ImageKit account (for image uploads)

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd 1-CarRental
```

### 2. Install server dependencies
```bash
cd server
npm install
```

### 3. Install client dependencies
```bash
cd ../client
npm install
```

## Environment Setup

Create `.env` files for both client and server:

### Server `.env`
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

### Client `.env`
```
VITE_API_URL=http://localhost:5000
```

## Running the Application

### Start the server
```bash
cd server
npm start
```

### Start the client (in a new terminal)
```bash
cd client
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

### Client
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Server
- `npm start` - Start the server

## Contributing

1. Create a feature branch
2. Commit your changes
3. Push to the branch
4. Open a pull request

## License

This project is open source and available under the MIT License.

## Contact

For questions or support, please create an issue in the repository.
