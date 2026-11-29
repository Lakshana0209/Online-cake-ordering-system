# Sweet Crumbs — Online Cake Ordering System

A full-stack starter application with a React storefront and a Spring Boot REST API connected to MySQL.

## Requirements
- Java 17+
- Node.js 20+
- MySQL 8+
- Maven 3.8+ (or use the included Maven wrapper if you add one)

## 1. Create the database
Open MySQL Workbench or the MySQL CLI and run:

```sql
CREATE DATABASE cake_ordering_db;
```

## 2. Configure the backend
Edit `backend/src/main/resources/application.properties` and set your MySQL username/password.
The default values are `root` and `password`; change them to match your local MySQL setup.

Start the backend:

```bash
cd backend
mvn spring-boot:run
```

The API runs at `http://localhost:8080`. On first start, Hibernate creates the tables and the application seeds sample cake products if the catalogue is empty.

## 3. Start the frontend
In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Included features
- Cake catalogue from the Spring Boot API
- Search and category filtering
- Cake details and add-to-cart
- Cart quantity updates and checkout
- Customer registration and login
- Order creation and customer order history
- Admin endpoints for listing cakes and updating order status
- MySQL persistence using Spring Data JPA

## Demo admin note
This starter does not hard-code an administrator password. Register a user normally. To grant admin access for local testing, update that user's `role` column to `ADMIN` in MySQL:

```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'your-email@example.com';
```

Then sign out and sign in again.

## API overview
- `GET /api/cakes`
- `GET /api/cakes/{id}`
- `GET /api/categories`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/orders` (requires bearer token)
- `GET /api/orders/my` (requires bearer token)
- `GET /api/admin/orders` (admin bearer token)
- `PATCH /api/admin/orders/{id}/status` (admin bearer token)
- `POST /api/admin/cakes` (admin bearer token)

The backend uses JWT bearer authentication. Keep the JWT secret private and replace the development secret before deployment. This is a development-ready academic project scaffold, not a production payment integration. Checkout records an order; it does not charge a card.
