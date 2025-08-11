# Task Management API

A robust RESTful API for task management with user authentication and authorization, built with Node.js, Express, and MongoDB. This project demonstrates proficiency in building secure, scalable backend applications with comprehensive testing and modern development practices.

## 🚀 Features

### Core Functionality
- **User Authentication & Authorization**: Secure JWT-based authentication system with role-based access control
- **Task Management**: Complete CRUD operations for tasks with user-specific access
- **Advanced Filtering**: Filter tasks by status, priority, due date, and custom criteria
- **Data Validation**: Comprehensive input validation and sanitization
- **Security**: Rate limiting, CORS protection, and security headers
- **Testing**: Comprehensive unit and integration test suite

### Technical Highlights
- **RESTful Architecture**: Clean, intuitive API design following REST principles
- **MongoDB Integration**: Efficient data modeling with Mongoose ODM
- **Error Handling**: Centralized error handling with meaningful error messages
- **Middleware Architecture**: Modular middleware for authentication, validation, and error handling
- **Environment Configuration**: Flexible configuration management with environment variables

## 🛠️ Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT)
- **Validation**: Express Validator
- **Security**: Helmet, CORS, Rate Limiting
- **Testing**: Jest with Supertest
- **Development**: Nodemon for hot reloading

## 📋 Prerequisites

Before running this application, ensure you have the following installed:

- Node.js (version 14.x or higher)
- MongoDB (version 4.x or higher)
- npm or yarn package manager

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd task-management-api
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory with the following variables:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/task_management
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

**Important Security Note**: Always use a strong, unique JWT secret in production environments.

### 4. Database Setup
Ensure MongoDB is running on your system. The application will automatically connect to the database specified in your `MONGODB_URI`.

### 5. Start the Application

#### Development Mode
```bash
npm run dev
```

#### Production Mode
```bash
npm start
```

The API will be available at `http://localhost:3000` (or your specified PORT).

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "data": {
    "user": {
      "_id": "60d5ecb74b24a1234567890a",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "isActive": true,
      "createdAt": "2023-06-25T10:30:00.000Z"
    }
  }
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

#### Update Password
```http
PATCH /api/auth/updatePassword
Authorization: Bearer <token>
Content-Type: application/json

{
  "passwordCurrent": "Password123",
  "password": "NewPassword123",
  "passwordConfirm": "NewPassword123"
}
```

### Task Endpoints

#### Get All Tasks
```http
GET /api/tasks
Authorization: Bearer <token>
```

**Query Parameters:**
- `status`: Filter by task status (pending, in-progress, completed)
- `priority`: Filter by priority (low, medium, high)
- `dueDateFrom`: Filter tasks due after this date
- `dueDateTo`: Filter tasks due before this date
- `sort`: Sort by field (e.g., `-createdAt`, `dueDate`)
- `page`: Page number for pagination (default: 1)
- `limit`: Number of tasks per page (default: 10)

**Example:**
```http
GET /api/tasks?status=pending&priority=high&page=1&limit=5
```

#### Get Single Task
```http
GET /api/tasks/:id
Authorization: Bearer <token>
```

#### Create Task
```http
POST /api/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive README and API documentation",
  "priority": "high",
  "dueDate": "2023-07-01T00:00:00.000Z"
}
```

#### Update Task
```http
PATCH /api/tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "completed",
  "title": "Updated task title"
}
```

#### Delete Task
```http
DELETE /api/tasks/:id
Authorization: Bearer <token>
```

#### Get Task Statistics
```http
GET /api/tasks/stats
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalTasks": 25,
    "overdueTasks": 3,
    "statusBreakdown": [
      { "_id": "pending", "count": 10 },
      { "_id": "in-progress", "count": 8 },
      { "_id": "completed", "count": 7 }
    ]
  }
}
```

## 🔒 Authentication & Security

### JWT Authentication
This API uses JSON Web Tokens for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### Security Features
- **Rate Limiting**: 100 requests per 15-minute window per IP
- **CORS Protection**: Configurable cross-origin resource sharing
- **Helmet**: Security headers for protection against common vulnerabilities
- **Input Validation**: Comprehensive validation using Express Validator
- **Password Security**: Bcrypt hashing with salt rounds

### User Roles
- **User**: Can manage their own tasks
- **Admin**: Extended permissions (future enhancement)

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage
```

### Test Structure
- **Unit Tests**: Individual function and middleware testing
- **Integration Tests**: Full API endpoint testing
- **Authentication Tests**: JWT and user management testing
- **Task Tests**: CRUD operations and business logic testing

### Test Coverage
The test suite covers:
- User registration and authentication flows
- Task CRUD operations
- Input validation and error handling
- Authorization and access control
- Database operations and data integrity

## 📁 Project Structure

```
task-management-api/
├── controllers/           # Request handlers and business logic
│   ├── authController.js
│   └── taskController.js
├── middleware/           # Custom middleware functions
│   ├── auth.js          # Authentication middleware
│   ├── errorHandler.js  # Global error handling
│   └── validation.js    # Input validation rules
├── models/              # Database models and schemas
│   ├── User.js
│   └── Task.js
├── routes/              # API route definitions
│   ├── auth.js
│   └── tasks.js
├── tests/               # Test files
│   ├── auth.test.js
│   ├── tasks.test.js
│   └── setup.js
├── .env                 # Environment variables
├── .gitignore          # Git ignore rules
├── jest.config.js      # Jest testing configuration
├── package.json        # Project dependencies and scripts
├── README.md           # Project documentation
└── server.js           # Application entry point
```

## 🚀 Deployment

### Environment Variables for Production
```env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb://your-production-db-url
JWT_SECRET=your-super-secure-jwt-secret
JWT_EXPIRE=7d
```

### Deployment Platforms
This API can be deployed on various platforms:

- **Heroku**: Easy deployment with MongoDB Atlas
- **DigitalOcean**: App Platform or Droplets
- **AWS**: EC2, Elastic Beanstalk, or Lambda
- **Vercel**: Serverless deployment
- **Railway**: Simple deployment with database

### Production Considerations
- Use a production-grade MongoDB instance (MongoDB Atlas recommended)
- Implement proper logging (Winston, Morgan)
- Set up monitoring and health checks
- Configure SSL/TLS certificates
- Implement backup strategies
- Set up CI/CD pipelines

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow the existing code style and conventions
- Write tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Express.js community for the excellent framework
- MongoDB team for the robust database solution
- JWT.io for authentication standards
- Jest community for testing framework

## 📞 Support

For support, email abanikanndatolulope@gmail.com or create an issue in the repository.

---

**Built with ❤️ by [AbanikanndaTolu]**

