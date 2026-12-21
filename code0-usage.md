# AI Usage Documentation – FriggoGPT

| **Project Name** | FriggoGPT |
| **Project Type** | AI-Powered Chatbot Application |
| **AI Development Assistant** | CodeZero |
| **Development Approach** | Built from Scratch |

---

## Activity 1: Initial Project Structure and Architecture

### Task

Planning the project architecture and organizing the frontend and backend.

### Prompt

> "I'm building an AI-powered chatbot application called FriggoGPT from scratch. I want to use React with Vite for the frontend and Node.js with Express for the backend. Help me plan a clean project folder structure and explain the purpose of each folder and file. Keep the frontend and backend separate."

### Expected Assistance

- Suggested a separate frontend and backend structure.
- Explained the purpose of components, routes, controllers, models, utilities and configuration files.
- Recommended a modular structure to make future development easier.

### Independent Verification

Reviewed the suggested architecture and created the project folders based on the requirements of FriggoGPT.

### Outcome

A structured project foundation was planned for independent frontend and backend development.

---

## Activity 2: API Testing Using Postman

### Task

Testing backend endpoints and verifying communication between the client and server.

### Prompt

> "I have developed the initial backend for FriggoGPT using Express.js. Help me test my backend APIs using Postman. Explain how to test the server health endpoint and chatbot POST endpoint, configure request headers and JSON request bodies, and verify the response status codes. Also help me identify errors if the API does not return the expected response."

### Expected Assistance

- Explained the difference between GET and POST requests.
- Guided the configuration of JSON request bodies in Postman.
- Helped identify request and response issues.
- Explained how to verify successful API responses.

### Independent Verification

Tested the backend endpoints using Postman and inspected the returned responses.

### Outcome

Backend endpoint testing and request-response validation were performed.

---

## Activity 3: Diagnosing MongoDB ECONNRESET Error

### Task

Troubleshooting a MongoDB Atlas connection issue.

### Prompt

> "While developing FriggoGPT, I encountered a MongoDB ECONNRESET error while connecting my Node.js backend to MongoDB Atlas. Help me diagnose the possible causes. Review my Mongoose connection configuration, environment variable loading, network access settings, and connection handling. Suggest a step-by-step debugging approach without changing unrelated parts of my application."

### Expected Assistance

- Explained possible causes of connection resets.
- Suggested checking the MongoDB connection URI.
- Recommended verifying Atlas network access and database connectivity.
- Suggested reviewing connection initialization and error handling.

### Independent Verification

Checked the database configuration and connection settings and restarted the backend to verify database connectivity.

### Outcome

The database connection issue was investigated and the connection was subsequently verified.

---

## Activity 4: API Error Handling and Validation

### Task

Improving error handling and input validation in the backend.

### Prompt

> "Review the error handling in my FriggoGPT Express backend. I want to handle invalid requests, missing message fields, OpenAI API failures, database errors, and unexpected server errors properly. Suggest an appropriate error-handling structure using meaningful HTTP status codes and clear JSON responses. Keep the implementation simple and suitable for a beginner-friendly project."

### Expected Assistance

- Suggested request validation before processing messages.
- Explained appropriate HTTP status codes.
- Recommended structured error responses.
- Suggested handling external API and database failures separately.

### Independent Verification

Tested invalid and valid requests using Postman and checked the returned status codes and error messages.

### Outcome

Error-handling improvements were evaluated and tested.

---

## Activity 5: Future Development and Scalability

### Task

Identifying improvements and planning future development features.

### Prompt

> "I'm developing FriggoGPT as an AI-powered chatbot from scratch. Review the current project architecture and suggest future improvements. Consider conversation history, persistent chat storage using MongoDB, chat deletion, user authentication, responsive UI, loading indicators, API security, and performance optimization. Prioritize the improvements and explain how they can be implemented gradually without rebuilding the application."

### Expected Assistance

- Suggested additional chatbot features.
- Explained possible improvements to frontend and backend organization.
- Recommended security and performance considerations.
- Helped prioritize future development tasks.

### Independent Verification

Reviewed the suggested enhancements and identified features suitable for future project iterations.

### Outcome

A roadmap of potential improvements was prepared for future development.

---
