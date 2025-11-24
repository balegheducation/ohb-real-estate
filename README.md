# Real Estate Platform – Technical Assessment

This repository contains my solution for the **Oman Housing Bank – Developer Technical Assessment**.  
The project is a full-stack Real Estate landing page and property details view built with:

- **Frontend:** React + TypeScript (Client-side only, no SSR)  
- **Backend:** NestJS + TypeScript  
- **Database:** PostgreSQL  
- **ORM:** Prisma
- **Containerization / Dev Env:** VS Code Dev Container + Docker

---

## 1. Repository Structure

```text
.
├── .devcontainer/
│   ├── devcontainer.json        # VS Code Dev Container configuration
│   ├── docker-compose.yml       # Postgres service and dev container config
│   └── Dockerfile               # Image used by the Dev Container
├── Projects/
│   ├── backend/                 # NestJS backend API project
│   ├── frontend/                # React frontend project
│   └── database/
│       └── script.sql           # DB schema, indexes, seed data
├── sample data/
│   └── images/
│       ├── lands/
│       ├── projects/
│       └── properties/
└── README.md
```

---

## 2. Prerequisites

### Recommended (Dev Container)
- Docker Desktop  
- Visual Studio Code  
- Dev Containers extension  

### If not using containers
- Node.js (LTS)
- npm or yarn
- PostgreSQL installed manually

---

## 3. Running with Docker (Alternative to Dev Container)

### Quick Start with Docker

```bash
cd developer-technical-assessment-starter-kit

# Start all services
docker compose up --build

# In a new terminal, setup database (first time only):
docker compose exec -T postgres psql -U postgres -d postgres < Projects/database/script.sql
docker compose exec backend npm run prisma:migrate
docker compose exec backend npm run prisma:seed
```

Or use the automated script:
```bash
./run-docker.sh
```

**Access:**
- Frontend: http://localhost:3001
- Backend: http://localhost:3000


## 5. Database Setup

All SQL scripts are located in:
```
Projects/database/script.sql
```

This file includes:
1. ✅ Table creation (projects, properties, lands, users, agent_contacts)
2. ✅ Indexes (B-tree indexes on city and price)
3. ✅ Full-text search indexes (PostgreSQL tsvector on name and details)

### Running the Database Script

**Seed data includes:**
- 350 projects
- 400 properties
- 300 lands
- 1 test user (email: `test@example.com`, password: `test123`)

---

## 6. Running the Application

### Backend (NestJS)

```bash
cd Projects/backend

# Install dependencies (if not already installed)
npm install

# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database
npm run prisma:seed

# Start development server
npm run start:dev
```

Backend will run on: `http://localhost:3000`

### Frontend (React)

```bash
cd Projects/frontend

# Install dependencies (if not already installed)
npm install

# Start development server
npm run dev
```

Frontend will run on: `http://localhost:3001`

---

## 7. Environment Variables

### Backend Environment Variables

Create `Projects/backend/.env`:

```env
DATABASE_URL="postgresql://postgres:postgres@db:5432/postgres?schema=public"
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:3001
```

**Note:** In Dev Container, use `db` as the hostname instead of `localhost`.

### Frontend Environment Variables

Create `Projects/frontend/.env`:

```env
VITE_API_URL=http://localhost:3000
```

---

## 8. API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

### Listings
- `GET /listings/popular?limit=6` - Get popular listings (top 3-6 from all tables)
- `GET /listings/search?q=query&limit=20` - Search listings
- `GET /property/:id` - Get property details
- `GET /project/:id` - Get project details
- `GET /land/:id` - Get land details

### Protected Endpoint
- `POST /agent-contact` - Contact agent (requires JWT)
  ```json
  {
    "listingType": "property|project|land",
    "listingId": "uuid",
    "message": "optional message"
  }
  ```


## 10. Test Credentials

- **Email**: `test@example.com`
- **Password**: `test123`

---

## 11. AI Tools Used

- **AI Tools Used**: ChatGPT/Claude - Used for generating database seeding scripts with realistic data and for helping write some queries quickly

---

## 12. Improvement Areas

Unit Tests: Not yet implemented due to time constraints.

Server-Side Rendering (SSR): I initially planned to use Next.js for SSR support, but was unable to implement it due to the project timeline.
---
