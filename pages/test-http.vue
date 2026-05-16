<template>
  <div class="min-h-screen bg-gray-50 py-12 px-4">
    <div class="max-w-6xl mx-auto">
      <div class="bg-white rounded-lg shadow-md p-8 mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">HTTP 拦截器测试</h1>
        <p class="text-gray-600 mb-6">企业级 API 请求拦截器功能测试</p>

        <div class="bg-gray-100 rounded-lg p-4 mb-6">
          <h3 class="font-semibold text-gray-700 mb-2">配置信息：</h3>
          <p class="text-sm text-gray-600">API 基础 URL: <code class="bg-gray-200 px-2 py-1 rounded">{{ apiBase }}</code></p>
        </div>
      </div>

      <!-- 测试区域 -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- GET 请求测试 -->
        <div class="bg-white rounded-lg shadow-md p-8">
          <h2 class="text-2xl font-bold text-gray-900 mb-4">GET 请求</h2>
          <p class="text-gray-600 mb-6">测试获取产品列表</p>

          <button
            @click="testGetRequest"
            :disabled="loading.get"
            class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-4"
          >
            {{ loading.get ? '请求中...' : '获取产品列表' }}
          </button>

          <div v-if="results.get" class="bg-gray-100 rounded-lg p-4">
            <h4 class="font-semibold text-gray-700 mb-2">响应结果：</h4>
            <pre class="bg-gray-200 p-4 rounded text-xs overflow-x-auto max-h-64 overflow-y-auto">{{ JSON.stringify(results.get, null, 2) }}</pre>
          </div>
        </div>

        <!-- POST 请求测试 -->
        <div class="bg-white rounded-lg shadow-md p-8">
          <h2 class="text-2xl font-bold text-gray-900 mb-4">POST 请求</h2>
          <p class="text-gray-600 mb-6">测试创建资源</p>

          <button
            @click="testPostRequest"
            :disabled="loading.post"
            class="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-4"
          >
            {{ loading.post ? '请求中...' : '创建产品' }}
          </button>

          <div v-if="results.post" class="bg-gray-100 rounded-lg p-4">
            <h4 class="font-semibold text-gray-700 mb-2">响应结果：</h4>
            <pre class="bg-gray-200 p-4 rounded text-xs overflow-x-auto max-h-64 overflow-y-auto">{{ JSON.stringify(results.post, null, 2) }}</pre>
          </div>
        </div>

        <!-- 错误处理测试 -->
        <div class="bg-white rounded-lg shadow-md p-8">
          <h2 class="text-2xl font-bold text-gray-900 mb-4">错误处理</h2>
          <p class="text-gray-600 mb-6">测试 404/500 错误处理</p>

          <div class="space-y-4">
            <button
              @click="test404Error"
              :disabled="loading.error404"
              class="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ loading.error404 ? '测试中...' : '测试 404 错误' }}
            </button>

            <button
              @click="test500Error"
              :disabled="loading.error500"
              class="w-full bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ loading.error500 ? '测试中...' : '测试 500 错误' }}
            </button>
          </div>
        </div>

        <!-- 通知测试 -->
        <div class="bg-white rounded-lg shadow-md p-8">
          <h2 class="text-2xl font-bold text-gray-900 mb-4">通知系统</h2>
          <p class="text-gray-600 mb-6">测试全局通知功能</p>

          <div class="space-y-4">
            <button
              @click="notification.success('操作成功！')"
              class="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              成功通知
            </button>

            <button
              @click="notification.error('操作失败，请重试')"
              class="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              错误通知
            </button>

            <button
              @click="notification.warning('请注意这个警告')"
              class="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              警告通知
            </button>

            <button
              @click="notification.info('这是一条提示信息')"
              class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              信息通知
            </button>
          </div>
        </div>
      </div>

      <!-- 使用说明 -->
      <div class="bg-white rounded-lg shadow-md p-8 mt-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">使用示例</h2>

        <div class="space-y-6">
          <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 class="font-semibold text-blue-800 mb-2">基础用法</h3>
            <pre class="bg-blue-100 p-4 rounded text-xs overflow-x-auto"><code>// 在任何 Vue 组件中使用
const http = useHttp()

// GET 请求
const { success, data } = await http.get('/api/users')

// POST 请求
const { success, data } = await http.post('/api/users', { name: 'John' })

// PUT 请求
const { success, data } = await http.put('/api/users/1', { name: 'Jane' })

// DELETE 请求
const { success } = await http.del('/api/users/1')</code></pre>
          </div>

          <div class="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 class="font-semibold text-green-800 mb-2">高级选项</h3>
            <pre class="bg-green-100 p-4 rounded text-xs overflow-x-auto"><code>// 带参数的请求
const { success, data } = await http.get('/api/users', {
  params: { page: 1, limit: 10 }
})

// 带重试的请求
const { success, data } = await http.get('/api/unstable', {
  retries: 3,
  timeout: 5000
})

// 禁用错误提示
const { success } = await http.del('/api/users/1', {
  showError: false
})

// 显示成功提示
const { success } = await http.post('/api/users', userData, {
  showSuccess: true
})</code></pre>
          </div>

          <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h3 class="font-semibold text-purple-800 mb-2">在 Nuxt 中使用</h3>
            <pre class="bg-purple-100 p-4 rounded text-xs overflow-x-auto"><code>// pages/users/index.vue
&lt;script setup lang="ts"&gt;
const http = useHttp()

// 获取用户列表
const { data: users } = await useFetch('/api/users')

// 或使用 useHttp
const { success, data } = await http.get('/api/users')
&lt;/script&gt;</code></pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 只需要引入一次
const http = useHttp()
const notification = useNotification()
const config = useRuntimeConfig()

// 配置信息
const apiBase = computed(() => config.public.apiBase)

// 加载状态
const loading = reactive({
  get: false,
  post: false,
  error404: false,
  error500: false
})

// 结果存储
const results = reactive({
  get: null as any,
  post: null as any
})

// GET 请求测试
const testGetRequest = async () => {
  loading.get = true
  results.get = null

  try {
    const response = await http.get('/api/products')
    results.get = response

    if (response.success) {
      notification.success('产品列表获取成功')
    }
  } catch (error) {
    console.error('GET request error:', error)
  } finally {
    loading.get = false
  }
}

// POST 请求测试
const testPostRequest = async () => {
  loading.post = true
  results.post = null

  try {
    const mockProduct = {
      name: 'Test Product',
      price: 999,
      category: 'Test'
    }

    const response = await http.post('/api/products', mockProduct, {
      showSuccess: true
    })

    results.post = response
  } catch (error) {
    console.error('POST request error:', error)
  } finally {
    loading.post = false
  }
}

// 404 错误测试
const test404Error = async () => {
  loading.error404 = true

  try {
    await http.get('/api/nonexistent-endpoint-12345')
  } catch (error) {
    console.error('404 error test:', error)
  } finally {
    loading.error404 = false
  }
}

// 500 错误测试
const test500Error = async () => {
  loading.error500 = true

  try {
    await http.get('/api/error-500')
  } catch (error) {
    console.error('500 error test:', error)
  } finally {
    loading.error500 = false
  }
}

useHead({
  title: 'HTTP 拦截器测试 - Lumina Jewelry'
})
</script>
