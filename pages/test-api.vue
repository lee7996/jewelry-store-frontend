<template>
  <div class="min-h-screen bg-gray-50 py-12 px-4">
    <div class="max-w-4xl mx-auto">
      <div class="bg-white rounded-lg shadow-md p-8 mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">API 连接测试</h1>
        <p class="text-gray-600 mb-6">测试 Nuxt 3 前端与 Spring Boot 后端的连接状态</p>

        <div class="bg-gray-100 rounded-lg p-4 mb-6">
          <h3 class="font-semibold text-gray-700 mb-2">配置信息：</h3>
          <p class="text-sm text-gray-600">API 基础 URL: <code class="bg-gray-200 px-2 py-1 rounded">{{ apiBase }}</code></p>
        </div>

        <button
          @click="testConnection"
          :disabled="loading"
          class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ loading ? '测试中...' : '测试 API 连接' }}
        </button>
      </div>

      <div v-if="result" class="bg-white rounded-lg shadow-md p-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">测试结果</h2>

        <div v-if="result.success" class="bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 class="font-semibold text-green-800 mb-2">✅ 连接成功</h3>
          <p class="text-green-700 text-sm">后端 API 正常工作！</p>
          <div class="mt-4">
            <h4 class="font-medium text-green-800 mb-2">响应数据：</h4>
            <pre class="bg-green-100 p-4 rounded text-xs overflow-x-auto">{{ JSON.stringify(result.data, null, 2) }}</pre>
          </div>
        </div>

        <div v-else class="bg-red-50 border border-red-200 rounded-lg p-4">
          <h3 class="font-semibold text-red-800 mb-2">❌ 连接失败</h3>
          <p class="text-red-700 text-sm">无法连接到后端 API，请检查：</p>
          <ul class="list-disc list-inside text-red-700 text-sm mt-2">
            <li>Spring Boot 后端是否运行在 http://localhost:8080</li>
            <li>CORS 配置是否正确</li>
            <li>API 端点路径是否正确</li>
          </ul>
          <div class="mt-4">
            <h4 class="font-medium text-red-800 mb-2">错误信息：</h4>
            <pre class="bg-red-100 p-4 rounded text-xs overflow-x-auto">{{ JSON.stringify(result.error, null, 2) }}</pre>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow-md p-8 mt-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">环境变量说明</h2>
        <div class="space-y-4 text-sm">
          <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 class="font-semibold text-blue-800 mb-2">.env 文件配置</h3>
            <pre class="bg-blue-100 p-4 rounded text-xs overflow-x-auto"># 客户端可用的 API 基础 URL
NUXT_PUBLIC_API_BASE="http://localhost:8080"</pre>
          </div>

          <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 class="font-semibold text-yellow-800 mb-2">在组件中使用</h3>
            <pre class="bg-yellow-100 p-4 rounded text-xs overflow-x-auto">// 方式1: 使用 useApi composable
const { apiBase, getProducts } = useApi()
const products = await getProducts()

// 方式2: 直接使用 useRuntimeConfig
const config = useRuntimeConfig()
const apiBase = config.public.apiBase // 'http://localhost:8080'</pre>
          </div>

          <div class="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 class="font-semibold text-green-800 mb-2">开发代理配置</h3>
            <pre class="bg-green-100 p-4 rounded text-xs overflow-x-auto">// nuxt.config.ts 中的代理配置
nitro: {
  devProxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
      prependPath: true
    }
  }
}</pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { apiBase, testConnection: apiTestConnection } = useApi()

const loading = ref(false)
const result = ref<{ success: boolean; data?: any; error?: any } | null>(null)

const testConnection = async () => {
  loading.value = true
  result.value = null

  // 等待一下以显示加载状态
  await new Promise(resolve => setTimeout(resolve, 500))

  result.value = await apiTestConnection()
  loading.value = false
}

useHead({
  title: 'API 测试 - Lumina Jewelry'
})
</script>
