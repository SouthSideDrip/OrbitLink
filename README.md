# 🛰️ OrbitLink
![Version](https://img.shields.io/badge/Version-v1.0.0-blue)
![Status](https://img.shields.io/badge/Status-In%20Development-orange)
![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-Backend-6DB33F)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1)
![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED)

### Beyond Earth. Within Reach.
### Beyond Earth. Within Reach.

OrbitLink is a full-stack satellite services e-commerce platform
developed as an individual university project.

The application enables users to explore satellite communication
services, manage shopping carts, place orders and communicate
with administrators through a question-and-answer system.

The project combines full-stack web development, relational
database management, authentication and an aerospace-inspired
user interface.

---

## Features

### User Features

- Email and password authentication
- Account registration and password recovery
- Satellite service catalog
- Shopping cart management
- Quantity and stock validation
- Order placement
- Purchase history
- Service-specific questions
- Administrator responses
- Responsive desktop and mobile layouts

### Administrator Features

- Role-based authorization
- Add new satellite services
- Manage inventory
- Update stock quantities
- View customer questions
- Respond to customer inquiries

### Technical Features

- RESTful API architecture
- Firebase Authentication integration
- Spring Security authorization
- Transactional order processing
- Server-side price calculation
- PostgreSQL relational database
- Docker-based database environment
- Scroll-triggered animations
- Automated startup scripts

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| JavaScript | Client-side logic |
| Material UI | Interface components |
| HTML5 & CSS3 | Structure and styling |
| Vite | Frontend development and build |
| Java | Backend development |
| Spring Boot | REST API |
| Spring Security | Authentication and authorization |
| Firebase Authentication | Identity management |
| PostgreSQL | Relational database |
| Hibernate & JDBC | Database access |
| Docker Compose | Database environment |
| Maven | Backend dependency management |
| Git & GitHub | Version control |

---

## System Architecture

```mermaid
flowchart TD
    A[User / Administrator] --> B[React Frontend]
    B --> C[Firebase Authentication]
    C -->|ID Token| B
    B -->|HTTP Requests| D[Spring Security]
    D --> E[REST Controllers]
    E --> F[Service Layer]
    F --> G[Repository Layer]
    G --> H[(PostgreSQL Database)]
```

Firebase Authentication manages user identities.
The React application sends Firebase ID tokens to the backend.

Spring Security validates the tokens, while application roles
stored in PostgreSQL determine access to protected operations.

---

## Satellite Services

| Service | Duration | Price |
|---|---|---|
| S-Band Communication | 30 minutes | $50 |
| X-Band Data Transfer | 60 minutes | $120 |
| Telemetry Monitoring | 24 hours | $200 |
| Ground Station Access | 120 minutes | $250 |
| UHF Communication | 30 minutes | $35 |
| Ka-Band Data Transfer | 60 minutes | $350 |
| L-Band Communication | 60 minutes | $75 |

Additional services can be created through the administrator panel.

---

## Database Design

OrbitLink uses five main relational database tables.

| Table | Description |
|---|---|
| users | User profiles and roles |
| services | Service information and inventory |
| orders | Purchase records and timestamps |
| order_items | Purchased services and quantities |
| questions | Customer questions and admin responses |

### Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    ORDERS ||--|{ ORDER_ITEMS : contains
    SERVICES ||--o{ ORDER_ITEMS : includes
    USERS ||--o{ QUESTIONS : asks
    SERVICES ||--o{ QUESTIONS : receives
    USERS o|--o{ QUESTIONS : answers

    USERS {
        bigint id PK
        string firebase_uid UK
        string name
        string email UK
        string role
        timestamp created_at
    }

    SERVICES {
        bigint id PK
        string name
        string description
        decimal price
        int stock
        int duration_minutes
        string frequency_band
        string image_url
        boolean is_active
        timestamp created_at
    }

    ORDERS {
        bigint id PK
        bigint user_id FK
        decimal total_price
        timestamp purchase_date
    }

    ORDER_ITEMS {
        bigint id PK
        bigint order_id FK
        bigint service_id FK
        int quantity
        decimal unit_price
    }

    QUESTIONS {
        bigint id PK
        bigint user_id FK
        bigint service_id FK
        string question
        string answer
        bigint answered_by FK
        timestamp created_at
        timestamp answered_at
    }
```

---

## Project Structure

```text
OrbitLink/
├── SourceCode/
│   ├── backend/
│   │   ├── src/
│   │   ├── mvnw
│   │   ├── mvnw.cmd
│   │   └── pom.xml
│   ├── frontend/
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── config/
│   │   │   ├── context/
│   │   │   ├── store/
│   │   │   ├── App.jsx
│   │   │   └── main.jsx
│   │   ├── package.json
│   │   └── package-lock.json
│   └── database/
├── OrbitLink.command
├── OrbitLink.bat
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## Installation

### Prerequisites

- Java Development Kit compatible with pom.xml
- Node.js and npm
- Docker Desktop
- Git
- Firebase project with Email/Password authentication enabled

### Tested Development Environment

| Software | Version |
|---|---|
| Java | 27.0.1.1 |
| Node.js | 24.23.0 |
| Spring Boot | 4.2.0 |
| PostgreSQL | 17.12 |
| Vite | 8.4.4 |

### 1. Clone the Repository

```bash
git clone https://github.com/SouthSideDrip/OrbitL-nk.git OrbitLink
cd OrbitLink
```

### 2. Configure Database Credentials

Create a `.env` file in the project root.

```env
DB_PASSWORD=your_database_password
```

An example configuration is provided in `.env.example`.

### 3. Configure Firebase

Create the following file.

```text
SourceCode/frontend/.env.local
```

Add your Firebase web application configuration.

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Enable Email/Password authentication in Firebase Console.

When using a different Firebase project, update the
`firebase.project-id` property in the following file.

```text
SourceCode/backend/src/main/resources/application.properties
```

The frontend and backend must use the same Firebase project.

### 4. Start the Database

Start Docker Desktop and execute the following command
from the project root.

```bash
docker compose up -d
```

Verify the database container.

```bash
docker ps
```

### 5. Restore the Database

The PostgreSQL backup is provided separately in the
academic submission package.

```text
SourceCode/database/orbitlink.dump
```

The backend uses Hibernate schema validation and therefore
requires an existing database schema.

For a fresh database, copy the backup into the container.

```bash
docker cp SourceCode/database/orbitlink.dump orbitlink_db:/tmp/orbitlink.dump
```

Restore the database.

```bash
docker exec orbitlink_db pg_restore --exit-on-error --single-transaction --no-owner --no-privileges -U orbitlink_user -d orbitlink /tmp/orbitlink.dump
```

Verify the restored tables.

```bash
docker exec orbitlink_db psql -U orbitlink_user -d orbitlink -c "\dt"
```

Database restoration is required only during the initial
setup of an empty database.

Firebase Authentication accounts are managed separately
from PostgreSQL database backups.

### 6. Install Frontend Dependencies

```bash
cd SourceCode/frontend
npm install
cd ../..
```

---

## Running the Application

### Automated Startup

After completing the initial setup, use the provided
startup scripts.

#### macOS

```bash
chmod +x OrbitLink.command
./OrbitLink.command
```

Alternatively, double-click `OrbitLink.command` in Finder.

#### Windows

```powershell
.\OrbitLink.bat
```

Alternatively, double-click `OrbitLink.bat`.

The startup scripts are designed to launch the database,
backend, frontend and default web browser.

The macOS startup script has been tested locally.
Windows validation is pending.

### Manual Startup

#### Backend — macOS

```bash
cd SourceCode/backend
./mvnw spring-boot:run
```

#### Backend — Windows

```powershell
cd SourceCode/backend
.\mvnw.cmd spring-boot:run
```

#### Frontend

Open a separate terminal from the project root.

```bash
cd SourceCode/frontend
npm run dev
```

### Application Addresses

| Component | Address |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080 |
| Services API | http://localhost:8080/api/services |
| PostgreSQL | 127.0.0.1:5432 |

---

## REST API

### Public Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/services` | Retrieve available services |

### Authenticated User Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users/sync` | Synchronize user profile |
| POST | `/api/store/orders` | Create an order |
| GET | `/api/store/orders` | Retrieve purchase history |
| POST | `/api/store/questions/{serviceId}` | Submit a question |
| GET | `/api/store/questions` | Retrieve user questions |

### Administrator Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/store/admin/services` | Create a service |
| PUT | `/api/store/admin/stock/{serviceId}` | Update inventory |
| GET | `/api/store/admin/questions` | Retrieve customer questions |
| POST | `/api/store/admin/questions/{questionId}` | Answer a question |

Protected endpoints require a valid Firebase ID token.

```http
Authorization: Bearer <firebase_id_token>
```

---

## Role-Based Access Control

| Feature | USER | ADMIN |
|---|:---:|:---:|
| Browse services | ✅ | ✅ |
| Manage shopping cart | ✅ | ✅ |
| Place orders | ✅ | ✅ |
| View personal purchase history | ✅ | ✅ |
| Submit questions | ✅ | ✅ |
| Add services | ❌ | ✅ |
| Update inventory | ❌ | ✅ |
| Answer customer questions | ❌ | ✅ |

New accounts receive the USER role by default.

Administrative privileges are assigned through authorized
database administration.

---

## Testing

### Frontend

```bash
cd SourceCode/frontend
npm run lint
npm run build
```

### Backend

```bash
cd SourceCode/backend
./mvnw test
```

On Windows, use `.\mvnw.cmd test`.

### Manual Functional Tests

- User registration and login
- Service catalog retrieval
- Shopping cart operations
- Order placement
- Automatic stock reduction
- Out-of-stock handling
- Purchase history retrieval
- Customer question submission
- Administrator responses
- Service creation
- Inventory updates
- Responsive interface layouts

---

## Security

- Firebase Authentication manages user credentials.
- Spring Security validates Firebase ID tokens.
- Administrative permissions are enforced on the backend.
- Order totals are calculated on the server.
- Stock availability is validated during checkout.
- Database transactions protect order consistency.
- Local environment files are excluded from version control.
- Database backups are excluded from the Git repository.

Private credentials must never be committed to version control.

---

## Project Scope

OrbitLink was developed as an individual academic project
focused on full-stack web development, database management
and authentication.

The platform simulates satellite service purchases using
demonstration data.

Real financial transactions, physical satellite connections
and ground station operations are outside the current scope.

---

## Future Improvements

- Service search and filtering
- Payment gateway integration
- Advanced inventory management
- Satellite pass scheduling
- Real-time telemetry visualization
- Interactive satellite tracking
- Order cancellation
- Email notifications
- Expanded automated testing
- Cloud deployment

---

## Development Acknowledgements

AI-assisted development tools were used to support
implementation, debugging, code review and documentation.

The project was developed individually, with responsibility
for integration, testing and final implementation remaining
with the author.


## Author

**Emirhan Uzun**

Computer Engineering Student  
Istanbul Topkapi University

[GitHub](https://github.com/SouthSideDrip)

---

*OrbitLink — Beyond Earth. Within Reach.*