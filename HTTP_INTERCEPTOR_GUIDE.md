# 企业级 HTTP 拦截器使用指南

## 📋 创建的文件清单

### 核心文件
1. **`stores/auth.ts`** - 用户认证状态管理
2. **`composables/useHttp.ts`** - HTTP 请求拦截器
3. **`composables/useNotification.ts`** - 全局通知系统
4. **`components/GlobalNotification.vue`** - 通知组件（可选）
5. **`pages/test-http.vue`** - 功能测试页面

## 🚀 功能特性

### 1. 自动 JWT Token 管理
- ✅ 自动从 Pinia Store 读取 Token
- ✅ 自动添加 `Authorization: Bearer <token>` 请求头
- ✅ 支持客户端和服务端 Token 存储
- ✅ Token 过期自动处理

### 2. 统一错误处理
- ✅ 自动拦截 401 未授权错误，跳转登录页
- ✅ 自动拦截 500 服务器错误，显示错误提示
- ✅ 支持自定义错误消息
- ✅ 支持禁用错误提示

### 3. 请求重试机制
- ✅ 支持自动重试失败的请求
- ✅ 指数退避重试策略
- ✅ 可配置重试次数

### 4. 全局通知系统
- ✅ 成功/错误/警告/信息提示
- ✅ 自动关闭和手动关闭
- ✅ 可配置显示时长

## 📖 使用方法

### 基础用法

```typescript
// 在任何 Vue 组件中使用
const http = useHttp()

// GET 请求
const { success, data } = await http.get('/api/users')

// POST 请求
const { success, data } = await http.post('/api/users', {
  name: 'John',
  email: 'john@example.com'
})

// PUT 请求
const { success, data } = await http.put('/api/users/1', {
  name: 'Jane'
})

// DELETE 请求
const { success } = await http.del('/api/users/1')

// PATCH 请求
const { success, data } = await http.patch('/api/users/1', {
  partial: 'update'
})
```

### 高级选项

```typescript
// 带查询参数
const { success, data } = await http.get('/api/users', {
  params: {
    page: 1,
    limit: 10,
    search: 'john'
  }
})

// 带重试机制
const { success, data } = await http.get('/api/unstable', {
  retries: 3,      // 重试3次
  timeout: 5000    // 5秒超时
})

// 禁用错误提示
const { success } = await http.delete('/api/users/1', {
  showError: false
})

// 显示成功提示
const { success } = await http.post('/api/users', userData, {
  showSuccess: true
})

// 自定义请求头
const { success, data } = await http.get('/api/data', {
  headers: {
    'X-Custom-Header': 'value'
  }
})

// 取消请求
const controller = new AbortController()
const { success } = await http.get('/api/slow', {
  signal: controller.signal
})

// 取消请求
controller.abort()
```

### 认证相关操作

```typescript
const authStore = useAuthStore()

// 登录
const { success } = await authStore.login({
  username: 'user@example.com',
  password: 'password123'
})

// 登出
authStore.logout()

// 检查认证状态
const isAuthenticated = authStore.isAuthenticated

// 获取当前用户
const user = authStore.user

// 获取 Token
const token = authStore.getToken()
```

### 通知系统

```typescript
const notification = useNotification()

// 显示成功消息
notification.success('操作成功！')

// 显示错误消息
notification.error('操作失败，请重试')

// 显示警告消息
notification.warning('请注意这个警告')

// 显示信息消息
notification.info('这是一条提示信息')

// 带标题的通知
notification.success('保存成功', '数据已保存到数据库')

// 自定义显示时长
notification.error('服务器错误', '错误', 10000) // 10秒
```

## 🔧 配置说明

### 环境变量

确保 `.env` 文件包含 API 配置：

```bash
NUXT_PUBLIC_API_BASE="http://localhost:8080"
```

### Nuxt 配置

`nuxt.config.ts` 已配置代理：

```typescript
nitro: {
  devProxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
      prependPath: true
    }
  }
}
```

## 📱 实际应用示例

### 在页面中使用

```typescript
// pages/products/index.vue
<script setup lang="ts">
const http = useHttp()
const notification = useNotification()

// 获取产品列表
const { data: products } = await useFetch('/api/products')

// 或使用 useHttp
const fetchProducts = async () => {
  const { success, data } = await http.get('/frontend/products')

  if (success) {
    notification.success('产品加载成功')
  }
}

// 创建产品
const createProduct = async (productData: any) => {
  const { success, data } = await http.post('/api/products', productData, {
    showSuccess: true
  })

  if (success) {
    await navigateTo(`/products/${data.id}`)
  }
}
</script>
```

### 在组件中使用

```vue
<!-- components/ProductForm.vue -->
<script setup lang="ts">
const http = useHttp()
const authStore = useAuthStore()

const submitForm = async (formData: any) => {
  // 检查认证状态
  if (!authStore.isAuthenticated) {
    await navigateTo('/login')
    return
  }

  // 提交表单
  const { success, data, error } = await http.post('/api/products', formData, {
    showSuccess: true
  })

  if (success) {
    console.log('产品创建成功:', data)
  } else {
    console.error('创建失败:', error)
  }
}
</script>
```

### 服务端 API 调用

```typescript
// server/api/hello.ts
export default defineEventHandler(async (event) => {
  const http = useHttp()
  const config = useRuntimeConfig()

  try {
    const response = await $fetch(`${config.public.apiBase}/api/data`)
    return response
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: 'API request failed'
    })
  }
})
```

## 🧪 测试

访问测试页面：`http://localhost:3000/test-http`

测试功能包括：
- ✅ GET/POST/PUT/DELETE 请求
- ✅ 错误处理（404/500）
- ✅ 认证 Token 管理
- ✅ 全局通知系统

## ⚠️ 重要提示

### 1. Token 存储策略
- **客户端**：使用 localStorage
- **服务端**：使用 HTTP-only Cookie
- **自动选择**：根据运行环境自动选择存储方式

### 2. 错误处理优先级
1. 自定义错误消息（响应中的 `message` 字段）
2. HTTP 状态码对应的标准错误消息
3. 默认错误消息

### 3. 401 错误自动处理
- 清除认证信息
- 保存当前页面路径
- 跳转到登录页
- 登录后可返回原页面

### 4. 请求重试策略
- 仅对网络错误和 5xx 错误重试
- 使用指数退避算法
- 默认重试 3 次，间隔 1s、2s、4s

## 🔍 调试技巧

### 查看请求详情
```typescript
const { success, data, error, code } = await http.get('/api/users')

console.log('成功:', success)
console.log('数据:', data)
console.log('错误:', error)
console.log('状态码:', code)
```

### 禁用特定错误提示
```typescript
// 不显示 404 错误提示
const { success } = await http.get('/api/old-resource', {
  showError: false
})
```

### 自定义超时时间
```typescript
// 设置 10 秒超时
const { success } = await http.get('/api/slow', {
  timeout: 10000
})
```

## 📚 最佳实践

1. **使用 TypeScript 类型**：定义接口类型
2. **统一错误处理**：利用拦截器的自动错误处理
3. **合理使用重试**：仅对幂等请求启用重试
4. **Token 管理**：使用 authStore 统一管理认证状态
5. **通知提示**：合理使用成功/错误提示提升用户体验

## 🚨 安全注意事项

1. **Token 存储**：生产环境建议使用 HTTP-only Cookie
2. **HTTPS**：生产环境必须使用 HTTPS
3. **CORS**：正确配置后端 CORS 策略
4. **输入验证**：前后端都要进行数据验证
5. **错误信息**：避免在错误消息中泄露敏感信息

这个企业级 HTTP 拦截器系统为你的 Nuxt 3 应用提供了完善的 API 请求处理能力！🎉
