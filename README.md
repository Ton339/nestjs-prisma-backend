# NestJS Prisma Backend

A robust and scalable backend starter built with [NestJS](https://nestjs.com/), [Prisma](https://www.prisma.io/), and [PostgreSQL](https://www.postgresql.org/). This project implements core features like Authentication (JWT), User Management, and a flexible Database schema.

## 🚀 Features

- **Framework**: NestJS (v11+) for a structured, modular architecture.
- **ORM**: Prisma for type-safe database access and migrations.
- **Database**: PostgreSQL with Docker Compose setup.
- **Security**: 
  - JWT Authentication (Passport.js)
  - Password hashing with Bcrypt
  - Role-based Access Control (RBAC)
- **Validation**: Request validation using `class-validator` and `class-transformer`.
- **Environment**: Managed via `@nestjs/config`.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: NestJS
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Containerization**: Docker
- **Tools**: ESLint, Prettier, Jest

## 📋 Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or later)
- [Docker](https://www.docker.com/) & Docker Compose
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

## ⚙️ Getting Started

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd nestjs-prisma-backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Setup
Copy the `.env.example` file to `.env` (if not already present) and update the variables:
```bash
cp .env.example .env
```
Default `.env` configuration:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nestjs_db?schema=public"
JWT_SECRET="your_secret_key"
```

### 4. Start the Database
Run the PostgreSQL container using Docker Compose:
```bash
docker-compose up -d
```

### 5. Database Migration
Generate the Prisma client and push the schema to the database:
```bash
npx prisma generate
npx prisma db push
```

## 🏃 Running the App

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

## 📂 Project Structure

```text
src/
├── auth/          # Authentication logic (JWT, Strategies, Guards)
├── common/        # Shared decorators, filters, and interceptors
├── prisma/        # Prisma service and module
├── users/         # User module (Controller, Service, DTOs, Entities)
├── main.ts        # Entry point
└── app.module.ts  # Root module
prisma/
└── schema.prisma  # Database schema definition
```

## 🔐 Authentication

This project uses JWT for authentication.
- **Register**: `POST /auth/register`
- **Login**: `POST /auth/login`
- **Protected Routes**: Use the `@UseGuards(JwtAuthGuard)` decorator.

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run e2e tests
npm run test:e2e
```

## 📄 License

This project is [UNLICENSED](LICENSE).
