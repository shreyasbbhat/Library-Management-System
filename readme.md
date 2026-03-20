
# 📚 Library Management System (Full-Stack) 🚀
A modern, decoupled web application built for managing a book inventory. This project features a **Spring Boot REST API** backend and a **Vanilla JavaScript** frontend.

## 🚀 Features
* **Full CRUD:** Create, Read, Update, and Delete books.
* **Real-time Search:** Filter books by title instantly as you type.
* **Unique Validation:** Prevents duplicate book titles from being added to the database.
* **Decoupled Architecture:** Clean separation between Frontend and Backend.
* **Responsive UI:** A professional dashboard designed with CSS Flexbox.

## 🛠️ Tech Stack
* **Backend:** Java 21, Spring Boot 3.x, Spring Data JPA.
* **Database:** MySQL 8.0.
* **Frontend:** HTML5, CSS3, JavaScript (Fetch API).
* **Tools:** VS Code, MySQL Workbench, Maven.

## 📋 Prerequisites
1.  **Java JDK 21** installed.
2.  **MySQL Server** running.
3.  **Maven** (included in Spring Boot wrapper).

## 🔧 Setup Instructions

### 1. Database Setup
1. Open MySQL Workbench.
2. Run the following command to create the schema:
   ```sql
   CREATE DATABASE library_db;
   ```

### 2. Backend Configuration
1. Navigate to `backend/src/main/resources/application.properties`.
2. Update the `spring.datasource.password` with your MySQL password.
3. Run the application from your IDE or terminal:
   ```bash
   ./mvnw spring-boot:run
   ```

### 3. Frontend Launch
1. Navigate to the `frontend/` folder.
2. Open `index.html` in any modern web browser (Chrome/Edge/Firefox).

## 🛣️ API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/books` | Fetch all books |
| **GET** | `/api/books/search?title=...` | Search books by title |
| **POST** | `/api/books` | Add a new unique book |
| **PUT** | `/api/books/{id}` | Update an existing book |
| **DELETE** | `/api/books/{id}` | Remove a book from inventory |

## 👤 Author
* **Shreyas B Bhat** - Computer Science Student (Diploma)
* Internship Project at **Sconti**
