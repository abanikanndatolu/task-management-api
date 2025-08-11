// Test setup file
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_jwt_secret_key';
process.env.MONGODB_URI = 'mongodb://localhost:27017/task_management_test';

// Increase timeout for database operations
jest.setTimeout(30000);

