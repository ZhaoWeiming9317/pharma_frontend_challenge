# Pharma Frontend Challenge

A Vue 3 + TypeScript pharmaceutical management system with drug, pharmacy, and prescription management features.

English | [简体中文](./README.zh-CN.md)

## 🚀 Quick Start

### Prerequisites

- **Node.js**: `^20.19.0` or `>=22.12.0`
- **Package Manager**: pnpm

### Installation

```bash
# Navigate to project directory
cd pharma_frontend_challenge

# Install dependencies
pnpm install
```

## 📜 Available Scripts

### Development

```bash
# Start development server with mock API (default)
npm run dev

# Start with explicit mock mode
npm run mock
```

The application will be available at `http://localhost:5173`

### Mock Server

This project uses **MSW (Mock Service Worker)** for API mocking. The mock server runs automatically in the browser when `VITE_USE_MOCK=true`.

**How it works:**

1. **MSW intercepts HTTP requests in the browser** - Service Worker catches all API calls before they reach the network
2. **Mock handlers return predefined responses** - Custom handlers simulate real API behavior with mock data
3. **No backend server needed for development** - Frontend can run independently without backend dependencies

**Mock data includes:**

- Drug list with CRUD operations
- Pharmacy list with drug allocations
- Prescription management

**Configuration:**

- Development mode: `.env.development` (mock enabled by default)
- Mock mode: `.env.mock` (explicit mock mode)
- Production mode: `.env.production` (real API)

### Testing

```bash
# Run unit tests (watch mode)
npm run test

# Run tests once
npm run test:run

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage

# Run linting checks
npm run lint

# Run type checking
npm run type-check
```

**Test Coverage:**

- ✅ Utility functions (validation logic)
- ✅ Composables (DataTable logic)
- ✅ API services (Drug CRUD operations)

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🏗️ Project Structure

```
pharma_frontend_challenge/
├── src/
│   ├── api/              # API service layer
│   ├── components/       # Reusable components
│   ├── composables/      # Vue composables
│   ├── i18n/            # Internationalization
│   ├── mocks/           # MSW mock handlers
│   ├── pages/           # Page components
│   ├── router/          # Vue Router config
│   ├── stores/          # Pinia stores
│   ├── types/           # TypeScript types
│   └── utils/           # Utility functions
├── public/              # Static assets
└── .env.*              # Environment configs
```

## 🎯 Features

### 1. 📦 Drug Management

- ✅ View all drugs with ID, name, manufacturer, batch, expiry, stock, and limit
- ✅ Visual marking for expired drugs
- ✅ Add new drugs with form validation
- ✅ Inline field-level validation errors
- ✅ Backend pagination support

### 2. 🏥 Pharmacy Management

- ✅ View list of all pharmacies
- ✅ Click to view pharmacy details
- ✅ Display allocated drugs with limits
- ✅ Backend pagination support

### 3. 💊 Prescription Management

- ✅ View prescription dashboard with status
- ✅ Open prescription details showing:
  - Requested drugs with dosage
  - Allocation and expiry validation
  - Visual status indicators
- ✅ Fulfill prescriptions with validation
- ✅ Block fulfillment if drugs are invalid
- ✅ Display detailed error messages
- ✅ Backend pagination support

### 4. 📑 Audit Logs

- ✅ View audit log table with prescription/patient/pharmacy ID and status
- ✅ Filter by patient ID, pharmacy ID, and status
- ✅ Click log to view details:
  - Requested drugs
  - Dispensed drugs
  - Failure reasons (if failed)
- ✅ Backend pagination + filter support

### Additional Features

- ✅ Unified pagination system across all pages
- ✅ Multi-language support (EN/ZH)
- ✅ Pre-commit hooks for code quality
- ✅ Comprehensive test coverage (53 tests)

## 🛠️ Tech Stack

- **Framework**: Vue 3 (Composition API)
- **Language**: TypeScript
- **State Management**: Pinia
- **Routing**: Vue Router
- **UI Library**: Element Plus
- **HTTP Client**: Axios
- **Mock API**: MSW (Mock Service Worker)
- **Build Tool**: Vite
- **Testing**: Vitest + Vue Test Utils
- **Linting**: ESLint + oxlint
- **Formatting**: Prettier

## 📝 Known Assumptions

1. **Mock Data Persistence**: Mock data is stored in memory and resets on page refresh. No local storage or backend persistence is implemented.

2. **API Endpoints**: The application uses a RESTful API structure:
   - Drugs: `GET /drugs`, `POST /drugs`
   - Pharmacies: `GET /pharmacies`, `GET /pharmacies/:id`
   - Prescriptions: `GET /prescriptions`, `GET /prescriptions/:id`, `POST /prescriptions/:id/fulfill`
   - Audit Logs: `GET /audit-logs` (with filters)

3. **Authentication**: No authentication/authorization is implemented. The system assumes all users have full access.

4. **Drug Allocation Logic**:
   - Each pharmacy has a predefined allocation limit for specific drugs
   - Prescriptions cannot exceed the pharmacy's allocation limit
   - No real-time inventory tracking is implemented

5. **Validation Rules**:
   - Drug names must be unique
   - Prescription amounts must be positive integers
   - Pharmacy allocations are validated against available drugs

6. **Browser Compatibility**: The application is optimized for modern browsers (Chrome, Firefox, Safari, Edge) and may not work in IE11.

7. **Internationalization**: Only English and Chinese (Simplified) are supported. Date/number formatting follows default locale settings.

8. **Error Handling**: Network errors show generic error messages. Detailed error logging is only available in the browser console.

## 🔧 Configuration

### Environment Variables

- `VITE_API_BASE_URL`: Backend API base URL
- `VITE_USE_MOCK`: Enable/disable mock mode (`true`/`false`)

### Switching Between Mock and Real API

**Option 1: Use different npm scripts**

```bash
npm run dev   # Uses .env.development (mock enabled)
npm run mock  # Uses .env.mock (mock enabled)
```

**Option 2: Modify environment file**

```bash
# In .env.development
VITE_USE_MOCK=false  # Disable mock, use real API
```

---

**Developed with ❤️ using Vue 3 + TypeScript**
