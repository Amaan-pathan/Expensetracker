# Deployment guide (Backend + Online MySQL)

## 1) Provision managed MySQL
- PlanetScale, Railway, Aiven, or AWS RDS work.
- Create a database and copy the connection string like:

```
mysql://USER:PASSWORD@HOST:PORT/DATABASE
```

## 2) Configure environment
Create `backend/.env` with:
```
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"
JWT_SECRET="your_strong_secret"
PORT=3000
FRONTEND_ORIGIN="https://your-frontend-domain"
```

## 3) Generate client and apply migrations
From `backend/`:
```
npx prisma generate
npx prisma migrate deploy
```
(Ensure migrations in `backend/prisma/migrations` are committed.)

## 4) Start server
```
node index.js
```
Or use your platform's start command/PM2.

## 5) Frontend config
Create `frontend/.env` with:
```
VITE_API_URL="https://your-backend-domain"
```
Build and deploy the frontend.

## Notes
- Allow connections to MySQL from your host (IP allowlist or private networking).
- PlanetScale: use the Prisma connection string and `migrate deploy`.
