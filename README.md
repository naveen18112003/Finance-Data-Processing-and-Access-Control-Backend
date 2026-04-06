# Finance Dashboard System Backend

A production-quality RESTful API built for a Finance Dashboard. Designed using a feature-based modular architecture, clean principles, and proper role-based access control.

## 🚀 Features
- **Authentication & Authorization**: Secure JWT-based auth with Role-Based Access Control (RBAC). 
- **Roles & Permissions**: Fine-grained access control with 3 distinct roles: `ADMIN`, `ANALYST`, `VIEWER`.
- **Finance Recording**: CRUD operations with soft deletes for tracking incomes and expenses.
- **Analytics Service**: Summary, trends, category-wise breakdowns, and recent activity endpoints.
- **Data Integrity & Validations**: Stringent request lifecycle validations utilizing `Joi`.
- **Security & Best Practices**: Includes Rate-limiting, Helmet headers, error centralization, and Async error catching. 

## 📂 Architecture (Feature-Based Modular Approach)
Instead of grouping files by type (e.g., all controllers in one folder, all models in another), this project structures them by **domain domains/feature modules** (e.g., Auth, User, Finance, Analytics).

*Why this architecture?*
- **Highly Scalable**: New modules can be added easily without cluttering root directories.
- **Microservices Ready**: Feature boundaries make it easier to split into microservices in the future.
- **Maintenance**: Locating all logic corresponding to a single domain takes seconds.

```
src/
├── config/        # Environment and Database configuration
├── constants/     # Role definitions, Error & Success Messages
├── middleware/    # Auth, Validation, Error Handling Middlewares
├── modules/       # Encapsulated Business Logic
│   ├── analytics/ # Aggregation endpoints
│   ├── auth/      # Login logic
│   ├── finance/   # Records management
│   └── user/      # User management
├── utils/         # Helper functions (APIError, response formatter)
├── validations/   # Custom validation rules (ObjectId, Password)
├── app.js         # API middleware and route mapping
└── server.js      # DB Connection & Server instantiation
```

## 🛠️ Database Schema Overview
- **User Schema**: Managed Identity. (Fields: `name`, `email`, `password`, `role`, `isActive`).
- **FinanceRecord Schema**: Track cash flow. (Fields: `amount`, `type`, `category`, `date`, `notes`, `createdBy`, `updatedBy`, `isDeleted`). Soft delete ensures historical auditing.

## 🔒 Role-Based Access Control
- **ADMIN**: Unrestricted access. Can manage users, create/update/delete records, view analytics.
- **ANALYST**: Read access to financial records and full access to analytics summaries/trends. Cannot manage users or manipulate records.
- **VIEWER**: Strict read-only access for viewing standard raw finance records. Cannot view high-level analytics or manage users.

---

## 💻 Tech Stack
- **Node.js** & **Express**
- **MongoDB** (Mongoose)
- **Security**: JWT, bcryptjs, Helmet, Express Rate Limit
- **Validation**: Joi `^17.x`

## ⚙️ Setup Instructions

### 1. Pre-requisites
- Node.js (v18+)
- MongoDB (Running locally or MongoDB Atlas)

### 2. Clone & Install
```sh
git clone <repository_url>
cd finance-dashboard
npm install
```

### 3. Environment Variables
Create a `.env` file in the root based on `.env.example` or just rename it. 
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/finance_dashboard
JWT_SECRET=super_secret_jwt_key
JWT_EXPIRES_IN=7d
```

### 4. Running the Project
#### Seed Dummy Data (Creates predefined Users and Finance Entries)
```sh
npm run seed
```

#### Start Server
*(Development Mode)*
```sh
npm run dev
```

*(Production Mode)*
```sh
npm start
```

---

## 📡 API Endpoints

### Auth Module
- `POST /api/v1/auth/login` - Login User & Receive Auth Token

### User Module
- `POST   /api/v1/users` - Create User (Admin Only)
- `GET    /api/v1/users` - List Users (Admin Only)
- `GET    /api/v1/users/:userId` - View specific User Details (Admin, Analyst)
- `PATCH  /api/v1/users/:userId` - Update specific User Details (Admin Only)

### Finance Module
- `POST   /api/v1/finances` - Add Record (Admin, Analyst)
- `GET    /api/v1/finances` - List Records with optional filtering/pagination (Admin, Analyst, Viewer)
- `GET    /api/v1/finances/:recordId` - View Record Details
- `PATCH  /api/v1/finances/:recordId` - Edit Record Details (Admin Only)
- `DELETE /api/v1/finances/:recordId` - Soft Delete Record (Admin Only)

### Analytics Module *(Accessible to Admin & Analyst)*
- `GET /api/v1/analytics/summary` - High-level income/expense/net balance
- `GET /api/v1/analytics/trends` - Multi-month aggregated totals
- `GET /api/v1/analytics/category` - Grouped totals by transaction category
- `GET /api/v1/analytics/recent` - Shows last 5 overall records

---

## 💡 Decisions & Trade-offs
1. **Soft Delete over Hard Delete**: In financial software, an audit trail is critical. Financial data is flagged as `isDeleted` in the `finance.repository.js` allowing admins to trace deletions accurately.
2. **Repository Pattern utilized**: Although Mongoose methods could be called in services directly, a `repository` acts as an interface to decouple business logic from the specific database ODM query syntax. Facilitates easier unit-testing and migration possibilities.
3. **Paging defaults**: Finance queries defaults to `limit: 10`. Missing this impacts server health on a fast growing database.
4. **Joi instead of Zod**: Joi handles Object schema validations cleanly coupled with Express middleware pipeline context without introducing large typescript abstractions overhead compared to Zod typically used for TRPC stacks.

## 🚀 Future Improvements
1. Implement `Redis` to cache Analytics GET calls heavily. Financial aggregates can be incredibly DB extensive.
2. Refresh-token strategy. The current implementation only features a short-lived Access token without silent rotation.
3. Export to CSV feature.
4. Comprehensive Integration tests using `Supertest/Jest`.