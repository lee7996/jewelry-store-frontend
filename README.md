# Jewelry Nuxt 3 Application

这是一个基于 Nuxt 3 的珠宝电商平台前端应用。

## 技术栈

- **框架**: Nuxt 3 (Vue 3)
- **样式**: TailwindCSS
- **状态管理**: Pinia (Nuxt 内置)
- **路由**: Vue Router (Nuxt 内置)
- **构建工具**: Vite

## 开始使用

### 安装依赖

```bash
npm install
```

### 开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:3000` 运行。

### 生产环境构建

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 项目结构

```
jewelry-nuxt/
├── .env                      # 环境变量
├── nuxt.config.ts           # Nuxt 配置
├── tailwind.config.js       # TailwindCSS 配置
├── assets/                   # 静态资源
│   └── css/
│       └── main.css         # 全局样式
├── components/              # Vue 组件
├── pages/                   # 页面路由
│   └── index.vue           # 首页
├── composables/            # 组合式函数
├── server/                 # 服务端路由
│   └── api/                # API 端点
├── public/                 # 静态文件
└── app.vue                # 根组件
```

## 环境变量

请确保在 `.env` 文件中配置以下变量：

```env
GEMINI_API_KEY=your_gemini_api_key_here
API_BASE_URL=http://localhost:8080/api
```

## API 集成

应用将与后端 Spring Boot 服务（运行在 `http://localhost:8080/api`）通信。

## 后续开发建议

1. **组件迁移**: 将 frontend-ui 中的 React 组件转换为 Vue 3 组件
2. **状态管理**: 使用 Pinia 管理全局状态（用户、购物车等）
3. **API 调用**: 使用 `$fetch` 或 `useFetch` 进行 API 调用
4. **路由**: 基于 pages 目录自动生成路由
5. **中间件**: 添加认证和权限中间件
6. **插件**: 集成第三方库（如图表、地图等）

## 从 Vite React 迁移

主要变化：
- React → Vue 3 组合式 API
- JSX → Vue 模板
- react-router → Nuxt 文件路由
- react-query → useFetch/useAsyncData
- Context API → Pinia stores
- CSS Modules → TailwindCSS utility classes
