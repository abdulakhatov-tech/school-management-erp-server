# School Management ERP/CRM

The School Management ERP/CRM Backend is designed to provide a modular, extensible, and secure API for managing all school operations, from academic performance to administrative processes. Built with Express.js, TypeScript, and MongoDB, this system ensures robust data integrity, multi-role access control, and seamless integration with modern frontend applications.

![alt text](./public/school-management.png)

## Features
- User Management:
    - Role-based access for Admin, Teacher, Parent, and Student.
    - Secure authentication and authorization.
- Academic Management:
    - Attendance tracking.
    - Grading and performance reports.
    - Scheduling lessons and exams.
- Communication:
    - Messaging between parents and teachers.
    - Real-time updates on grades and attendance.
- Analytics:
    - Reports on school performance metrics.
    - Dashboard for administrators.
- Extensibility:
    - Modular design for easy feature addition.
    - Built-in support for plugins.

## Technologies Used
- Backend Framework: Express.js
- Programming Language: TypeScript
- Database: MongoDB with Mongoose ODM
- Authentication: JWT with refresh tokens
- Validation: Zod for schema validation
- Task Scheduling: Node-schedule or Bull.js
- API Documentation: Postman (OpenAPI Specification)
- Testing: Jest with Supertest
- Environment Variables: dotenv
- Deployment: Docker, Kubernetes (optional)

## Getting Started

### Prerequisites

Ensure you have the following installed:

- Node.js (v16.x or higher) – Download Node.js
- npm or yarn – Download npm
- MongoDB (local or hosted) – Download MongoDB
- Docker (optional for deployment) – Download Docker

## Installation
1. Clone the repository:
```
  git clone https://github.com/abdulakhatov-dev/school-management-server.git
  cd school-management-server
```
2. Install dependencies:
```
  npm install
  # or
  yarn install
```

### Configuration

1. Create a .env file in the root directory and configure the following environment variables:
```
MONGO_URI=mongodb+srv://islomabdulakhatov:crm@cluster0.q8ixf.mongodb.net
CLIENT_URL=http://localhost:5173
JWT_SECRET=crm-secret
PORT=8000

CLOUDINARY_CLOUD_NAME=drzujsdf3
CLOUDINARY_API_KEY=489111127916237
CLOUDINARY_API_SECRET=1ikuzfmnhHYnP98DpTN8zR6LAC8
```

### Running the Application

1. Start the development server:
```
  npm run dev
  # or
  yarn dev
```

2. For production build:
```
  npm run build
  npm start
```

3. Access the API at http://localhost:8000.

## Project Structure

A senior-level folder structure ensures scalability and maintainability for long-term development:
```
school-management-server/
├── src/
│   ├── controllers/      # Request handlers for routes
│   ├── models/           # Mongoose schemas and models
│   ├── routes/           # API route definitions
│   ├── middlewares/      # Custom middleware (e.g., auth, validation)
│   ├── services/         # Business logic and reusable services
│   ├── utils/            # Utility functions
│   ├── config/           # Configuration files (e.g., database, environment)
│   ├── app.ts            # Express app initialization
│   └── server.ts         # Server entry point
├── tests/                # Unit and integration tests
├── .env                  # Environment variables
├── .gitignore            # Git ignored files
├── package.json          # Project metadata and scripts
├── tsconfig.json         # TypeScript configuration
└── README.md             # Documentation

```

## Best Practices

- Use environment variables for sensitive configurations.
- Modularize business logic into services.
- Apply DRY principles to avoid code duplication.
- Write unit and integration tests for critical functionalities.
- Use strong typing (TypeScript) for reliability and maintainability.
- Follow RESTful conventions for API design.

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Contact

For queries or support, contact:

-   Developer: Islom Abdulakhatov
-   Email: islomabdulakhatov@gmail.com
-   GitHub: abdulakhatov-dev
-   Telegram: https://t.me/Islom_Abdulakhatov
-   Linkedin: https://www.linkedin.com/in/islom-abdulakhatov/