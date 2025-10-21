# Smart Parking System

A modern, responsive web application for finding, booking, and managing parking spots in real-time. Built with HTML, Tailwind CSS, and vanilla JavaScript.

## Features

### 🚗 Core Features
- **Real-time Parking Search** - Find available parking spots near you
- **Interactive Maps** - Google Maps integration with live availability markers
- **Smart Booking System** - Multi-step booking flow with vehicle selection
- **Real-time Updates** - WebSocket integration for live availability updates
- **QR Code Integration** - Generate and scan QR codes for parking access
- **Mobile-First Design** - Fully responsive across all devices

### 👥 User Roles
- **Drivers** - Find and book parking spots
- **Parking Owners** - Manage parking lots and view analytics
- **Admins** - System administration and analytics

### 📱 Key Pages
- **Home** - Interactive map with parking markers
- **Search** - Advanced search with filters
- **Parking Details** - Detailed parking lot information
- **Booking Flow** - Step-by-step booking process
- **User Dashboard** - Manage bookings, vehicles, and profile
- **Admin Dashboard** - Analytics and system management

## Tech Stack

- **Frontend**: HTML5, Tailwind CSS, Vanilla JavaScript
- **Maps**: Google Maps API
- **Real-time**: Socket.io
- **HTTP Client**: Axios
- **Charts**: Chart.js
- **QR Codes**: QRCode.js
- **Build Tool**: Vite
- **PWA**: Service Worker + Manifest

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Google Maps API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-parking-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
   VITE_API_URL=http://localhost:3001/api
   VITE_SOCKET_URL=http://localhost:3001
   ```

4. **Build Tailwind CSS**
   ```bash
   npm run tailwind:build
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open in browser**
   Navigate to `http://localhost:3000`

### Production Build

```bash
npm run build
```

## Project Structure

```
src/
├── js/
│   ├── pages/           # Page components
│   │   ├── HomePage.js
│   │   ├── LoginPage.js
│   │   ├── RegisterPage.js
│   │   ├── SearchPage.js
│   │   └── NotFoundPage.js
│   ├── app.js          # Main application
│   ├── router.js       # Client-side routing
│   ├── auth.js         # Authentication service
│   ├── api.js          # API service
│   ├── socket.js       # WebSocket service
│   └── utils.js        # Utility functions
├── styles/
│   ├── input.css       # Tailwind input file
│   └── output.css      # Generated CSS
└── assets/             # Static assets
```

## Features Overview

### 🗺️ Interactive Map
- Real-time parking availability markers
- Color-coded availability indicators
- Current location detection
- Filter and search functionality

### 🔍 Advanced Search
- Location-based search
- Price range filtering
- Distance filtering
- Slot type filtering (Regular, Covered, EV Charging)
- Feature filtering (Security, Valet, 24/7)
- Rating filtering

### 📱 Mobile-First Design
- Responsive design for all screen sizes
- Touch-friendly interface
- Swipe gestures
- Bottom sheet navigation
- PWA support

### 🔐 Authentication
- Email/password login
- User registration
- Password strength validation
- Social login (Google, Apple)
- Password reset functionality

### 📊 Real-time Features
- Live parking availability updates
- Booking confirmations
- Price change notifications
- Parking full alerts
- WebSocket integration

### 🎨 UI Components
- Custom button components
- Form validation
- Toast notifications
- Modal dialogs
- Loading states
- Error handling

## API Integration

The application expects a REST API with the following endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh token

### Parking
- `GET /api/parking/nearby` - Get nearby parking lots
- `GET /api/parking/search` - Search parking lots
- `GET /api/parking/:id` - Get parking lot details

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user bookings
- `GET /api/bookings/:id` - Get booking details

## WebSocket Events

### Client → Server
- `join_parking_lot` - Join parking lot updates
- `leave_parking_lot` - Leave parking lot updates
- `request_live_availability` - Request live availability

### Server → Client
- `availability_update` - Parking availability update
- `booking_confirmed` - Booking confirmation
- `parking_full` - Parking lot full notification
- `price_changed` - Price change notification

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.
