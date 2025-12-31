# Real-time Dashboard - Full Stack Learning Project

Dự án học tập Full Stack với các công nghệ hiện đại nhất.

## 🚀 Tech Stack

### Frontend
- React 18 + Vite + TypeScript
- React Query (TanStack Query) - Data fetching & caching
- Zustand - State management
- Shadcn UI - Component library
- TailwindCSS - Styling
- Socket.IO Client - Real-time communication

### Backend
- NestJS - Framework
- PostgreSQL - Database
- TypeORM - ORM
- Redis - Caching
- RabbitMQ - Message Queue
- Socket.IO - WebSocket
- JWT - Authentication
- Docker - Containerization

## 📦 Cài đặt & Chạy

### 1. Chạy Database & Services (Docker)

```bash
# Khởi động PostgreSQL, Redis, RabbitMQ
docker-compose up -d

# Kiểm tra services đang chạy
docker-compose ps
```

Services sẽ chạy ở:
- PostgreSQL: `localhost:5432`
- Redis: `localhost:6379`
- RabbitMQ: `localhost:5672` (Management UI: `http://localhost:15672`)

### 2. Backend Setup

```bash
cd backend

# Cài đặt dependencies
npm install

# Tạo file .env
cp .env.example .env

# Chạy backend (development)
npm run start:dev
```

Backend chạy ở: `http://localhost:4000`

### 3. Frontend Setup

```bash
cd frontend

# Cài đặt dependencies
npm install

# Tạo file .env
cp .env.example .env

# Chạy frontend
npm run dev
```

Frontend chạy ở: `http://localhost:3000`

## 🔑 API Endpoints

### Auth
- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/logout` - Đăng xuất
- `GET /api/auth/me` - Lấy thông tin user hiện tại
- `POST /api/auth/refresh` - Refresh token

### Users
- `GET /api/users` - Lấy danh sách users
- `GET /api/users/:id` - Lấy thông tin user

### Dashboard
- `GET /api/dashboard/stats` - Lấy thống kê dashboard

## 📚 Cấu trúc Project

```
Project_1/
├── frontend/              # React Frontend
│   ├── src/
│   │   ├── components/    # UI Components (Shadcn)
│   │   ├── hooks/         # Custom React Hooks
│   │   ├── layouts/       # Layout components
│   │   ├── lib/           # Utils, configs (axios, react-query, socket)
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services với React Query
│   │   ├── stores/        # Zustand stores
│   │   └── styles/        # CSS styles
│   └── package.json
│
├── backend/               # NestJS Backend
│   ├── src/
│   │   ├── modules/       # Feature modules
│   │   │   ├── auth/      # Authentication
│   │   │   ├── users/     # User management
│   │   │   ├── dashboard/ # Dashboard
│   │   │   └── socket/    # WebSocket Gateway
│   │   ├── shared/        # Shared modules (Redis, etc)
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
│
└── docker-compose.yml     # Docker services
```

## 🎯 Features Đã Implement

### ✅ Frontend
- [x] React Router v6 với Protected Routes
- [x] React Query setup với query keys factory
- [x] Zustand stores (Auth, UI, Notification)
- [x] Shadcn UI components
- [x] Axios interceptors (auto refresh token)
- [x] Socket.IO client setup
- [x] Auth pages (Login, Register)
- [x] Dashboard layout với sidebar
- [x] Theme switching (Light/Dark)

### ✅ Backend
- [x] NestJS base structure
- [x] JWT Authentication (Access + Refresh token)
- [x] PostgreSQL với TypeORM
- [x] User CRUD
- [x] Redis integration
- [x] Socket.IO Gateway
- [x] Docker Compose setup
- [x] Global validation pipe
- [x] CORS configuration

## 🔥 Học tiếp

1. **React Query Deep Dive**: Xem file `src/services/*.service.ts` để học cách dùng React Query
2. **Zustand**: Xem `src/stores/` để hiểu state management
3. **NestJS**: Xem `backend/src/modules/` để học cấu trúc module
4. **Socket.IO**: Xem `socket.gateway.ts` và `use-socket.ts`

## 🛠️ Next Steps

- [ ] Thêm Message Queue với RabbitMQ
- [ ] Real-time dashboard updates qua Socket.IO
- [ ] Analytics module với charts
- [ ] User management CRUD
- [ ] File upload
- [ ] Email notifications
- [ ] CI/CD với GitHub Actions
- [ ] Unit tests
- [ ] E2E tests

## 📝 Notes

- Default user sẽ được tạo khi register
- JWT token expires sau 1 ngày
- Refresh token expires sau 7 ngày
- Redis dùng để cache data
- RabbitMQ sẽ dùng cho background jobs

---

Made with ❤️ for learning
