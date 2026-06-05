# Full-Stack E-Commerce Project

A complete e-commerce solution built with modern web technologies, featuring both frontend and backend implementations.

## Project Structure

The project is divided into two main parts:

### Frontend (`/frontend`)

- Built with React + TypeScript + Vite
- Redux for state management
- Features:
  - User authentication (Login/Signup)
  - Product browsing with category filters
  - Shopping cart functionality
  - Responsive design
  - Type-safe development

### Backend (`/src`)

- Node.js backend with TypeScript
- Features:
  - RESTful API architecture
  - User authentication and authorization
  - Product management
  - Shopping cart operations
  - Order processing
  - Email service integration
  - Advanced logging system

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (for database)

## Getting Started

1. Clone the repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd full-ecommerce-project
```

2. Install backend dependencies
```bash
npm install
```

3. Install frontend dependencies
```bash
cd frontend
npm install
```

4. Set up environment variables

- Create `.env` file in the root directory
- Create `.env` file in the frontend directory

5. Start the backend server
```bash
# From the root directory
npm run dev
```

6. Start the frontend development server

```bash
# From the frontend directory
npm run dev
```

## Features

- 🔐 User Authentication
- 🛍️ Product Browsing and Filtering
- 🛒 Shopping Cart Management
- 📱 Responsive Design
- 📧 Email Notifications
- 🔍 Product Search
- 🎯 Category Filtering
- 📊 Admin Dashboard (coming soon)

## Technical Stack

### Frontend

- React + TypeScript
- Vite for build tooling
- Redux Toolkit for state management
- React Router for navigation
- Modern CSS with modular styling

### Backend

- Node.js with TypeScript
- MongoDB with Mongoose
- Express.js
- JWT for authentication
- Advanced logging with Winston
- Email service integration

## Project Structure

```
├── frontend/           # React frontend application
├── src/               # Backend source code
│   ├── modules/       # Feature modules (auth, products, cart, etc.)
│   ├── config/        # Configuration files
│   ├── schemas/       # MongoDB schemas
│   └── utils/         # Utility functions
└── logs/              # Application logs
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
