# Nuxt 3 前端与 Spring Boot 后端连接指南

## 📋 修改的文件清单

### 1. **`.env`** - 环境变量配置
- ✅ 添加了 `NUXT_PUBLIC_API_BASE="http://localhost:8080"`
- ✅ 移除了旧的 `API_BASE_URL`，使用 Nuxt 3 标准的客户端变量前缀 `NUXT_PUBLIC_`

### 2. **`nuxt.config.ts`** - Nuxt 配置文件
- ✅ 更新了 `runtimeConfig.public.apiBase` 使用 `NUXT_PUBLIC_API_BASE`
- ✅ 添加了 `nitro.devProxy` 配置处理开发环境跨域问题

### 3. **新增文件**
- ✅ `composables/useApi.ts` - API 调用组合式函数
- ✅ `pages/test-api.vue` - API 连接测试页面

## 🔧 配置详解

### 环境变量命名规则
在 Nuxt 3 中，环境变量有特定的命名规则：

```bash
# 私有变量（仅在服务端可用）
NUXT_SECRET_API_KEY="secret_key"

# 公共变量（在客户端和服务端都可用）
NUXT_PUBLIC_API_BASE="http://localhost:8080"
```

### 开发代理配置
`nitro.devProxy` 配置解决了本地开发时的跨域问题：

```typescript
nitro: {
  devProxy: {
    '/api': {
      target: 'http://localhost:8080',  // 代理目标
      changeOrigin: true,                // 改变请求头中的 origin
      prependPath: true                  // 保留原始路径
    }
  }
}
```

## 🚀 使用方法

### 方式1：使用组合式函数
```typescript
// 在任何 Vue 组件中
const { apiBase, getProducts } = useApi()

// 调用 API
const { success, data, error } = await getProducts()
```

### 方式2：直接使用配置
```typescript
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

// 发起请求
const response = await $fetch(`${apiBase}/frontend/products`)
```

### 方式3：使用代理路径（推荐）
```typescript
// 开发环境会自动代理到 http://localhost:8080/api
const response = await $fetch('/api/products')
```

## 🧪 测试连接

1. 确保 Spring Boot 后端运行在 `http://localhost:8080`
2. 启动 Nuxt 开发服务器：`npm run dev`
3. 访问测试页面：`http://localhost:3000/test-api`
4. 点击"测试 API 连接"按钮

## 📱 实际应用示例

### 产品页面集成
```typescript
// pages/products/index.vue
<script setup lang="ts">
const { apiBase } = useApi()

// 获取产品列表
const { data: products } = await useFetch(`${apiBase.value}/frontend/products`)

// 或使用代理路径
const { data: products } = await useFetch('/api/products')
</script>
```

### 服务端 API 调用
```typescript
// server/api/hello.ts
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const response = await $fetch(`${config.public.apiBase}/api/data`)
  return response
})
```

## ⚠️ 注意事项

### 生产环境部署
```bash
# 生产环境 .env 文件
NUXT_PUBLIC_API_BASE="https://your-production-api.com"
```

### CORS 配置
确保 Spring Boot 后端的 CORS 配置允许前端域名：

```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:3000")
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowCredentials(true);
    }
}
```

### 环境变量优先级
1. `.env` 文件中的值
2. `nuxt.config.ts` 中的默认值
3. 系统环境变量

## 🔍 调试技巧

### 查看当前配置
```typescript
const config = useRuntimeConfig()
console.log('API Base:', config.public.apiBase)
console.log('App URL:', config.public.appUrl)
```

### 检查代理是否工作
打开浏览器开发者工具 Network 面板，查看请求 URL：
- 代理成功：`http://localhost:3000/api/...`
- 代理失败：直接请求 `http://localhost:8080/api/...`

## 📚 相关文档

- [Nuxt 3 Runtime Config](https://nuxt.com/docs/guide/concepts/runtime-config)
- [Nuxt 3 composables](https://nuxt.com/docs/api/composables/use-runtime-config)
- [Nitro Proxy](https://nitro.unjs.io/guide/config#devproxy)

## ✅ 检查清单

- [ ] `.env` 文件包含 `NUXT_PUBLIC_API_BASE`
- [ ] `nuxt.config.ts` 配置了 `runtimeConfig.public.apiBase`
- [ ] `nuxt.config.ts` 配置了 `nitro.devProxy`
- [ ] Spring Boot 后端正在运行
- [ ] CORS 配置正确
- [ ] 测试页面验证连接成功

配置完成！现在你的 Nuxt 3 前端已经可以与 Spring Boot 后端通信了。🎉
