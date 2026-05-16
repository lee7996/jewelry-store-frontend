// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },

  modules: ['@nuxtjs/tailwindcss'],

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    // Private keys (only available server-side)
    geminiApiKey: process.env.GEMINI_API_KEY,

    public: {
      // Public keys (exposed to client) - 优先使用 NUXT_PUBLIC_ 前缀的环境变量
      // apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:8080',
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://127.0.0.1:8080',
      appUrl: process.env.APP_URL || 'http://localhost:3000'
    }
  },

  // Auto import components
  components: true,

  // Vite config
  vite: {
    server: {
      port: 3000
    }
  },

  // 开发时代理配置，解决跨域问题
  // nitro: {
  //   devProxy: {
  //     '/api': {
  //       target: 'http://localhost:8080',
  //       changeOrigin: true,
  //       prependPath: true,
  //       // 确保代理正确处理路径
  //       rewrite: (path) => path.replace(/^\/api/, '/api')
  //     }
  //   }
  // },

  // 配置反向代理（相当于 Nginx 转发）
  // routeRules: {
  //   '/api/**': { 
  //     proxy: 'http://localhost:8080/api/**' 
  //   }
  // }
  // 【核心修复】：移除冲突的 nitro.devProxy，只保留 Nuxt 3 官方推荐的 routeRules
  routeRules: {
    '/api/**': { 
      proxy: 'http://127.0.0.1:8080/api/**' 
    }
  }
})
