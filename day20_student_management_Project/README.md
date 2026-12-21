# Student Management System – Day 20 Mini Project

## Project Overview
A full-stack Student Management System developed using React.js, Spring Boot, and MySQL. It allows users to manage student records through a simple dashboard.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

**Backend**
- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- Maven
- REST APIs

**Database**
- MySQL

## Features
- Add new students
- View all student records
- Update student details
- Delete student records
- Search students by name or email
- Filter students by course
- Dashboard statistics
- React and Spring Boot API integration

## Project Structure

```text
day20_student_management_Project/
├── backenddemo/
│   └── backenddemo/
│       ├── src/
│       ├── pom.xml
│       └── mvnw.cmd
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## How to Run the Project

### 1. Start MySQL
Create a database named `backenddemo_db`.

### 2. Run Backend

Set your MySQL password in PowerShell:

```powershell
$env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
```

Navigate to the backend folder and run:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL: `http://localhost:8080`

### 3. Run Frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoint

`http://localhost:8080/api/students`

## Project Objective
To understand and implement full-stack application development using React.js, Spring Boot REST APIs, MySQL database connectivity, and CRUD operations.

## Author
Ganesh Gaikwad

Java Full Stack Internship – Day 20
