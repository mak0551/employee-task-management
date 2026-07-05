# Employee Task Management System

A full-stack Employee Task Management System built using **React, TypeScript, Node.js, Express, Prisma, and PostgreSQL**.

## Features

### Authentication

- User Registration
- User Login
- JWT Authentication
- Remember Me
- Logout

### Dashboard

#### Admin

- Total Employees
- Total Tasks
- Completed Tasks
- Pending Tasks

#### Employee

- My Tasks
- Completed Tasks
- Pending Tasks
- Overdue Tasks

### Employee Management

- Add Employee
- Edit Employee
- Delete Employee
- Search Employees
- Pagination

### Task Management

- Create Task
- Assign Task to Employee
- Edit Task
- Delete Task
- Update Task Status
- File Upload

### Notifications

- Task Assigned
- Task Completed
- Upcoming Due Tasks

### Reports

- Completed Tasks Report
- Pending Tasks Report
- Employee-wise Task Report
- Export CSV
- Export Excel

---

# Tech Stack

## Frontend

- React
- TypeScript
- Redux Toolkit
- React Router DOM
- Axios
- Tailwind CSS

## Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- JWT
- Multer
- bcrypt

---

# Folder Structure

```
employee-task-management/

client/
server/
README.md
database.sql
architecture-diagram.png
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/<your-username>/employee-task-management.git
```

---

## Backend

```bash
cd server

npm install

cp .env.example .env
```

Configure `.env`

```env
DATABASE_URL="postgresql://username:password@localhost:5432/employee_task_management"

JWT_SECRET="supersecret"

PORT=5000

CLIENT_URL=http://localhost:5173
```

Generate Prisma Client

```bash
npx prisma generate
```

Run migrations

```bash
npx prisma migrate deploy
```

Start Backend

```bash
npm run dev
```

---

## Frontend

```bash
cd client

npm install

npm run dev
```

Frontend

```
http://localhost:5173
```

Backend

```
http://localhost:5000
```

---

# Test Credentials

## Admin

```
Email:
admin@gmail.com

Password:
Admin123
```

## Employee

```
Email:
employee@gmail.com

Password:
Employee123
```

---

# API

Authentication

```
POST /register

POST /login
```

Employees

```
GET

POST

PUT

DELETE
```

Tasks

```
GET

POST

PUT

DELETE

PATCH /tasks/:id/status
```

Reports

```
GET /reports

Export CSV

Export Excel
```

---

# Database

PostgreSQL

Prisma ORM

Migration SQL file is included as `database.sql`.

---

# Author

Mohammed Ahmed Khan