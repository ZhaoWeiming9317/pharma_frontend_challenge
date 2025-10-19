# Pharma Frontend Challenge | 药房前端挑战

A Vue 3 + TypeScript pharmaceutical management system with drug, pharmacy, and prescription management features.

一个基于 Vue 3 + TypeScript 的药品管理系统，包含药品、药房和处方管理功能。

## 🚀 Quick Start | 快速开始

### Prerequisites | 前置要求

- **Node.js**: `^20.19.0` or `>=22.12.0`
- **Package Manager**: pnpm

### Installation | 安装

```bash
# Navigate to project directory | 进入项目目录
cd pharma_frontend_challenge

# or | 或者
pnpm install
```

## 📜 Available Scripts | 可用脚本

### Development | 开发

```bash
# Start development server with mock API (default)
# 启动开发服务器（默认使用模拟 API）
npm run dev

# Start with explicit mock mode
# 显式启动模拟模式
npm run mock
```

The application will be available at `http://localhost:5173`

应用将在 `http://localhost:5173` 运行

### Mock Server | 模拟服务器

This project uses **MSW (Mock Service Worker)** for API mocking. The mock server runs automatically in the browser when `VITE_USE_MOCK=true`.

本项目使用 **MSW (Mock Service Worker)** 进行 API 模拟。当 `VITE_USE_MOCK=true` 时，模拟服务器会在浏览器中自动运行。

**How it works | 工作原理:**

1. MSW intercepts HTTP requests in the browser
2. Mock handlers return predefined responses
3. No backend server needed for development

**Mock data includes | 模拟数据包括:**
- Drug list with CRUD operations | 药品列表及增删改查
- Pharmacy list with drug allocations | 药房列表及药品分配
- Prescription management | 处方管理

**Configuration | 配置:**
- Development mode: `.env.development` (mock enabled by default)
- Mock mode: `.env.mock` (explicit mock mode)
- Production mode: `.env.production` (real API)

### Testing | 测试

```bash
# Run linting checks
# 运行代码检查
npm run lint

# Run type checking
# 运行类型检查
npm run type-check
```

**Note:** Unit/E2E tests are not configured in this project yet.

**注意：** 本项目暂未配置单元测试/端到端测试。

### Build | 构建

```bash
# Build for production
# 生产环境构建
npm run build

# Preview production build
# 预览生产构建
npm run preview
```

## 🏗️ Project Structure | 项目结构

```
pharma_frontend_challenge/
├── src/
│   ├── api/              # API service layer | API 服务层
│   ├── components/       # Reusable components | 可复用组件
│   ├── composables/      # Vue composables | Vue 组合式函数
│   ├── i18n/            # Internationalization | 国际化
│   ├── mocks/           # MSW mock handlers | MSW 模拟处理器
│   ├── pages/           # Page components | 页面组件
│   ├── router/          # Vue Router config | 路由配置
│   ├── stores/          # Pinia stores | Pinia 状态管理
│   ├── types/           # TypeScript types | TypeScript 类型
│   └── utils/           # Utility functions | 工具函数
├── public/              # Static assets | 静态资源
└── .env.*              # Environment configs | 环境配置
```

## 🎯 Features | 功能特性

### Drug Management | 药品管理
- ✅ List, create, edit, delete drugs | 药品列表、创建、编辑、删除
- ✅ Search and filter | 搜索和筛选
- ✅ Pagination | 分页

### Pharmacy Management | 药房管理
- ✅ List pharmacies | 药房列表
- ✅ View drug allocations | 查看药品分配
- ✅ Allocation limit management | 分配限额管理

### Prescription Management | 处方管理
- ✅ Create prescriptions | 创建处方
- ✅ Validate drug availability | 验证药品可用性
- ✅ Check allocation limits | 检查分配限额
- ✅ Multi-language support (EN/ZH) | 多语言支持（英文/中文）

## 🛠️ Tech Stack | 技术栈

- **Framework**: Vue 3 (Composition API)
- **Language**: TypeScript
- **State Management**: Pinia
- **Routing**: Vue Router
- **UI Library**: Element Plus
- **HTTP Client**: Axios
- **Mock API**: MSW (Mock Service Worker)
- **Build Tool**: Vite
- **Linting**: ESLint + oxlint
- **Formatting**: Prettier

## 📝 Known Assumptions | 已知假设

### English

1. **Mock Data Persistence**: Mock data is stored in memory and resets on page refresh. No local storage or backend persistence is implemented.

2. **API Endpoints**: The application assumes a RESTful API structure with endpoints like `/api/drugs`, `/api/pharmacies`, `/api/prescriptions`.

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

### 中文

1. **模拟数据持久化**：模拟数据存储在内存中，页面刷新后会重置。未实现本地存储或后端持久化。

2. **API 端点**：应用假设使用 RESTful API 结构，端点如 `/api/drugs`、`/api/pharmacies`、`/api/prescriptions`。

3. **身份验证**：未实现身份验证/授权。系统假设所有用户拥有完全访问权限。

4. **药品分配逻辑**：
   - 每个药房对特定药品有预定义的分配限额
   - 处方不能超过药房的分配限额
   - 未实现实时库存跟踪

5. **验证规则**：
   - 药品名称必须唯一
   - 处方数量必须为正整数
   - 药房分配会根据可用药品进行验证

6. **浏览器兼容性**：应用针对现代浏览器（Chrome、Firefox、Safari、Edge）优化，可能不支持 IE11。

7. **国际化**：仅支持英文和简体中文。日期/数字格式遵循默认区域设置。

8. **错误处理**：网络错误显示通用错误消息。详细错误日志仅在浏览器控制台中可用。

## 🔧 Configuration | 配置

### Environment Variables | 环境变量

- `VITE_API_BASE_URL`: Backend API base URL | 后端 API 基础 URL
- `VITE_USE_MOCK`: Enable/disable mock mode (`true`/`false`) | 启用/禁用模拟模式

### Switching Between Mock and Real API | 切换模拟和真实 API

**Option 1: Use different npm scripts | 选项 1：使用不同的 npm 脚本**
```bash
npm run dev   # Uses .env.development (mock enabled)
npm run mock  # Uses .env.mock (mock enabled)
```

**Option 2: Modify environment file | 选项 2：修改环境文件**
```bash
# In .env.development
VITE_USE_MOCK=false  # Disable mock, use real API
```

## 📄 License | 许可证

This project is for educational/challenge purposes.

本项目仅用于教育/挑战目的。

---

**Developed with ❤️ using Vue 3 + TypeScript**