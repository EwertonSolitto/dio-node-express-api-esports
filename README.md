
# 🕹️ DIO Node + Express API – Esports Teams & Players

<img src="https://github.com/EwertonSolitto/dio-node-express-api-esports/blob/main/assets/preview.png" alt="API Preview" />

## 📝 About

A full-featured **CRUD API** built with **Node.js**, **Express**, **TypeScript**, and **Prisma ORM**, focused on managing Esports teams and players across various games and countries.

Easily extensible and ready for integration with frontend apps or third-party services.

## 🧩 Features

✅ Built with **Express + TypeScript**  
✅ Uses **PostgreSQL** via **Prisma ORM**  
✅ Modular structure and clean architecture  
✅ Supports filtering by country and game  
✅ Includes Docker-based DB setup  
✅ Seed initial data for quick start

## 📁 API Routes

### 🧍 Players

- `GET /players` → Get all players  
- `GET /players/:id` → Get player by ID  
- `GET /players/country/:country` → Get players by country  
- `GET /players/game/:game` → Get players by game  
- `POST /players/register/:teamid` → Register new player to a team  
- `PUT /players/:id` → Update player by ID  
- `DELETE /players/:id` → Delete player by ID

### 🏆 Teams

- `GET /teams` → Get all teams  
- `GET /teams/:id` → Get team by ID  
- `GET /teams/country/:name` → Get teams by country  
- `POST /teams/register` → Register new team  
- `PUT /teams/:id` → Update team by ID  
- `DELETE /teams/:id` → Delete team by ID

## 🧪 Example Requests

```http
GET http://localhost:3333/players
GET http://localhost:3333/players/game/Valorant
POST http://localhost:3333/players/register/1
```

## ⚙️ Technologies Used

- ⚡ Node.js  
- 🌐 Express  
- 🔡 TypeScript  
- 🧩 Prisma ORM  
- 🐘 PostgreSQL (via Docker)  

## 📦 Dependencies

- [`express`](https://www.npmjs.com/package/express) – HTTP server  
- [`prisma`](https://www.prisma.io/) – ORM  
- [`@prisma/client`](https://www.npmjs.com/package/@prisma/client) – Prisma client  
- [`tsx`](https://www.npmjs.com/package/tsx) – Run TypeScript easily  
- [`tsup`](https://www.npmjs.com/package/tsup) – Build tool  

## 🚀 Getting Started

> Make sure **Node.js** and **Docker** are installed on your system

1. 📁 Clone the repository

```bash
git clone https://github.com/EwertonSolitto/dio-node-express-api-esports.git
```

2. 📂 Enter the project directory

```bash
cd dio-node-express-api-esports
```

3. 📦 Install dependencies

```bash
npm install
```

4. 🐘 Start PostgreSQL with Docker

```bash
docker compose up -d
```

5. 🔧 Setup Prisma

```bash
npm run prisma-generate
npm run prisma-migrate
```

6. 🌱 Seed initial data

```bash
npx tsx prisma/data/seed.ts
```

7. ▶️ Start development server

```bash
npm run dev
```

8. 🛠 Build for production

```bash
npm run dist
```
