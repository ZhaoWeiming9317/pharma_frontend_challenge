# 药房前端挑战

一个基于 Vue 3 + TypeScript 的药品管理系统，包含药品、药房和处方管理功能。

[English](./README.md) | 简体中文

## 🚀 快速开始

### 前置要求

- **Node.js**: `^20.19.0` 或 `>=22.12.0`
- **包管理器**: pnpm

### 安装

```bash
# 进入项目目录
cd pharma_frontend_challenge

# 安装依赖
pnpm install
```

## 📜 可用脚本

### 开发

```bash
# 启动开发服务器（默认使用模拟 API）
npm run dev

# 显式启动模拟模式
npm run mock
```

应用将在 `http://localhost:5173` 运行

### 模拟服务器

本项目使用 **MSW (Mock Service Worker)** 进行 API 模拟。当 `VITE_USE_MOCK=true` 时，模拟服务器会在浏览器中自动运行。

**工作原理：**

1. **MSW 在浏览器中拦截 HTTP 请求** - Service Worker 在请求到达网络之前捕获所有 API 调用
2. **模拟处理器返回预定义响应** - 自定义处理器使用模拟数据模拟真实 API 行为
3. **开发时无需后端服务器** - 前端可以独立运行，无需依赖后端服务

**模拟数据包括：**
- 药品列表及增删改查操作
- 药房列表及药品分配
- 处方管理

**配置：**
- 开发模式：`.env.development`（默认启用模拟）
- 模拟模式：`.env.mock`（显式模拟模式）
- 生产模式：`.env.production`（真实 API）

### 测试

```bash
# 运行代码检查
npm run lint

# 运行类型检查
npm run type-check
```

**注意：** 本项目暂未配置单元测试/端到端测试。

### 构建

```bash
# 生产环境构建
npm run build

# 预览生产构建
npm run preview
```

## 🏗️ 项目结构

```
pharma_frontend_challenge/
├── src/
│   ├── api/              # API 服务层
│   ├── components/       # 可复用组件
│   ├── composables/      # Vue 组合式函数
│   ├── i18n/            # 国际化
│   ├── mocks/           # MSW 模拟处理器
│   ├── pages/           # 页面组件
│   ├── router/          # 路由配置
│   ├── stores/          # Pinia 状态管理
│   ├── types/           # TypeScript 类型
│   └── utils/           # 工具函数
├── public/              # 静态资源
└── .env.*              # 环境配置
```

## 🎯 功能特性

### 药品管理
- ✅ 药品列表、创建、编辑、删除
- ✅ 搜索和筛选
- ✅ 分页

### 药房管理
- ✅ 药房列表
- ✅ 查看药品分配
- ✅ 分配限额管理

### 处方管理
- ✅ 创建处方
- ✅ 验证药品可用性
- ✅ 检查分配限额
- ✅ 多语言支持（英文/中文）

## 🛠️ 技术栈

- **框架**: Vue 3 (Composition API)
- **语言**: TypeScript
- **状态管理**: Pinia
- **路由**: Vue Router
- **UI 库**: Element Plus
- **HTTP 客户端**: Axios
- **模拟 API**: MSW (Mock Service Worker)
- **构建工具**: Vite
- **代码检查**: ESLint + oxlint
- **代码格式化**: Prettier

## 📝 已知假设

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

## 🔧 配置

### 环境变量

- `VITE_API_BASE_URL`: 后端 API 基础 URL
- `VITE_USE_MOCK`: 启用/禁用模拟模式（`true`/`false`）

### 切换模拟和真实 API

**选项 1：使用不同的 npm 脚本**
```bash
npm run dev   # 使用 .env.development（启用模拟）
npm run mock  # 使用 .env.mock（启用模拟）
```

**选项 2：修改环境文件**
```bash
# 在 .env.development 中
VITE_USE_MOCK=false  # 禁用模拟，使用真实 API
```

---

**使用 Vue 3 + TypeScript 开发 ❤️**
