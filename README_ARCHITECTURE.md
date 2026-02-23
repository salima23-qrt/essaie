# Architecture Bookstore Optimisée

## 🐳 Mode Docker (Recommandé)

```bash
docker compose down
docker compose build --no-cache
docker compose up
```

Accès: http://localhost

## 💻 Mode Développement Local

**Prérequis:**
- PostgreSQL running on localhost:5432
- Node.js 20+
- npm

**Terminal 1** - API Gateway (port 3000):
```bash
cd bookstore
npm install
npm run start:dev -- bookstore-api-gateway
```

**Terminal 2** - Books microservice (port 3001):
```bash
cd bookstore
npm run start:dev -- books
```

**Terminal 3** - Users microservice (port 3002):
```bash
cd bookstore
npm run start:dev -- users
```

**Terminal 4** - Angular Frontend (port 4200 avec proxy):
```bash
cd bookfront
npm install
npm start
```

## 📁 Architecture

```
bookstore/
├── .env                          # Configuration (localhost)
├── apps/
│   ├── books/                   # Microservice TCP (port 3001)
│   │   ├── src/
│   │   │   ├── main.ts         # TCP Server on 0.0.0.0:3001
│   │   │   ├── books-app.module.ts  # Database + BooksModule
│   │   │   └── books/
│   │   │       ├── books.module.ts
│   │   │       ├── books.controller.ts  # @MessagePattern handlers
│   │   │       └── books.service.ts
│   │   └── Dockerfile
│   ├── users/                   # Microservice TCP (port 3002)
│   │   ├── src/
│   │   │   ├── main.ts         # TCP Server on 0.0.0.0:3002
│   │   │   ├── users.module.ts
│   │   │   ├── users.controller.ts
│   │   │   └── users.service.ts
│   │   └── Dockerfile
│   └── bookstore-api-gateway/   # HTTP Server (port 3000)
│       ├── src/
│       │   ├── main.ts         # HTTP (CORS enabled)
│       │   ├── bookstore-api-gateway.module.ts
│       │   ├── books/          # Calls Books microservice via TCP
│       │   │   ├── books.module.ts
│       │   │   ├── books.controller.ts  # @Controller('books')
│       │   │   └── books.service.ts
│       │   └── users/          # Calls Users microservice via TCP
│       └── Dockerfile

bookfront/
├── proxy.conf.json             # Dev proxy: /api → localhost:3000
├── angular.json               # Configured with proxy.conf.json
├── src/
│   └── app/
│       └── services/
│           └── service.ts      # Calls /api/books (proxied in dev)
└── Dockerfile
```

## 🔄 Communication Flow

### Docker Mode:
```
Browser → Nginx:80
  → /api/books → bookstore-api-gateway:3000/books
    → [TCP] → books:3001 (findAllBooks handler)
      → PostgreSQL:5432
```

### Dev Mode:
```
Browser → Angular:4200
  → /api/books (proxy.conf.json)
    → API Gateway:3000/books
      → [TCP] → books:3001 (findAllBooks handler)
        → PostgreSQL:5432
```

## 🐛 Troubleshooting

**Error 500 on /api/books:**
- Check if Books microservice is running
- Check if PostgreSQL is accessible
- Check logs: `docker logs bookstore-books` (Docker)

**Proxy not working in dev:**
- Ensure `ng serve` runs with proxy.conf.json
- Check angular.json has `proxyConfig: "proxy.conf.json"` in development config

**Connection refused on localhost:3001:**
- In Docker: services communicate via container names (bookstore-books:3001)
- In Dev: use localhost:3001
