# LottoResults

A premium lottery results platform: Next.js (App Router) frontend, ASP.NET Core 8 Clean Architecture API, PostgreSQL, Redis.

## Project structure

```
frontend/   Next.js 16 + TypeScript + Tailwind v4 + shadcn/ui
backend/    ASP.NET Core 8 Web API (Domain / Application / Infrastructure / Api / Tests)
docker-compose.yml   PostgreSQL + Redis for local development
```

## Local development

### 1. Start PostgreSQL and Redis

```bash
docker compose up -d
```

Postgres is exposed on `localhost:5434` (not the default 5432, to avoid clashing with other local Postgres instances), Redis on `localhost:6379`.

### 2. Run the API

```bash
cd backend/src/LottoResults.Api
dotnet run --urls http://localhost:5080
```

On first run in Development, the API automatically applies EF Core migrations and seeds the six lottery games with realistic draw history. Swagger UI is available at `http://localhost:5080/swagger`.

### 3. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Copy `.env.example` to `.env.local` first (already present in this repo, pointed at `http://localhost:5080`) if you need to change the API URL.

The app runs at `http://localhost:3000`.

## Games seeded

Lotto, Lotto Plus 1, Lotto Plus 2, PowerBall, PowerBall Plus, Daily Lotto — with deterministic (but time-relative) draw history so "latest" and "upcoming" always reflect the current date.

## Tests

```bash
cd backend && dotnet test
cd frontend && npm run lint && npx tsc --noEmit
```
