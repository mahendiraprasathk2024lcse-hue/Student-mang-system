# Student Management System (Full Stack)

A full stack Student Management System with a premium animated React frontend, a Spring Boot REST API, and a MySQL database.

## Tech Stack

- **Frontend:** React 18, Vite, React Router DOM, Axios, Bootstrap 5, custom CSS animations
- **Backend:** Java 21, Spring Boot 3.4, Spring Web, Spring Data JPA, Hibernate, Maven
- **Database:** MySQL (database `student_db`, table `students`)

## Features

- Dashboard with animated stats, department distribution donut chart, and age group bar chart
- Add, view, edit, and delete students (full CRUD against MySQL)
- Search students by name (server-side SQL query)
- Sortable table columns, department filter, pagination, and CSV export
- Input validation on both frontend and backend
- Global exception handling with meaningful JSON error responses
- Responsive, animated, premium UI

## Getting Started

### 1. MySQL

Make sure MySQL 8 is running on localhost:3306, then set your credentials in
`backend/src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

The `student_db` database and `students` table are created automatically by Hibernate on first start.

### 2. Backend (port 8081)

```bash
cd backend
mvn spring-boot:run
```

### 3. Frontend (port 5173)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## REST API

| Method | Endpoint              | Description              |
|--------|-----------------------|--------------------------|
| GET    | /api/students         | All students (`?search=`)|
| GET    | /api/students/{id}    | Student by ID            |
| POST   | /api/students         | Create a student         |
| PUT    | /api/students/{id}    | Update a student         |
| DELETE | /api/students/{id}    | Delete a student         |

## Project Structure

```
student-management/
  backend/    Spring Boot REST API (controller, service, repository, entity, dto, exception, config)
  frontend/   React + Vite app (components, pages, services)
```
