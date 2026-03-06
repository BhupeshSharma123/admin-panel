# RIDENOW Admin Panel

React-based admin panel for managing the RIDENOW ride-hailing platform.

## Features

- Dashboard with real-time statistics
- User management (view, search, delete)
- Driver management (approve, reject, delete, change status)
- Rides monitoring with filters
- Analytics with charts
- System settings configuration

## Installation

```bash
cd admin-panel
npm install
```

## Running

```bash
npm start
```

The admin panel will run on `http://localhost:3001` (or next available port).

## Default Login

- Email: `admin@ridenow.com`
- Password: `admin123`

## Backend Connection

The panel connects to the backend API at `http://localhost:3000/api`. Make sure your backend server is running.

## API Endpoints Used

- `POST /api/admin/login` - Admin authentication
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/users` - List users
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/drivers` - List drivers
- `PUT /api/admin/drivers/:id/status` - Change driver status
- `DELETE /api/admin/drivers/:id` - Delete driver
- `GET /api/admin/rides` - List rides
- `GET /api/admin/analytics` - Analytics data
- `GET /api/admin/settings` - Get settings
- `PUT /api/admin/settings` - Update settings
