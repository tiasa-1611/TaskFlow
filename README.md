TaskFlow – MERN Stack Task Management Application

Project Description
TaskFlow is a web-based task management application developed using the MERN stack. It helps users organize their daily work, manage tasks, set priorities, and track task completion.

Features
Add new tasks.
View all tasks.
Add task descriptions.
Set task priority (Low, Medium, High).
Set task due dates.
Mark tasks as completed.
Delete tasks.
View total, pending, and completed task counts.

Technologies Used
Frontend:React.js, HTML, CSS, JavaScript
Backend:Node.js, Express.js
Database:MongoDB
Tools:VS Code, Git, GitHub, MongoDB Atlas

Project Structure
client/ – React frontend
server/ – Node.js and Express backend
server/models/– MongoDB task model
server/routes/ – Task API routes

Installation and Setup

1. Clone the repository

git clone https://github.com/tiasa-1611/TaskFlow.git
cd TaskFlow


2. Start the backend

cd server
npm install


Create a .env file inside the server folder and add:

PORT=5000
MONGO_URI=your_mongodb_connection_string


Start the backend:

node index.js


3. Start the frontend

Open a new terminal:

cd client
npm install
npm run dev


Open the local URL displayed in the terminal, usually http://localhost:5173.

## Author
Developed as a software development internship assessment project.
