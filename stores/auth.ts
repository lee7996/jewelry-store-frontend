/**
 * 用户认证状态管理
 */
export const useAuthStore = defineStore('auth', () => {
  // Cookie 名称常量
  const TOKEN_KEY = 'auth_token'
  const USER_KEY = 'auth_user'

  // 状态
  const token = ref<string | null>(null)
  const user = ref<any>(null)
  const isAuthenticated = computed(() => !!token.value)

  /**
   * 初始化认证状态（从 Cookie 或 localStorage 读取）
   */
  const initializeAuth = () => {
    if (import.meta.client) {
      // 客户端：从 localStorage 读取
      const savedToken = localStorage.getItem(TOKEN_KEY)
      const savedUser = localStorage.getItem(USER_KEY)

      if (savedToken) {
        token.value = savedToken
      }

      if (savedUser) {
        try {
          user.value = JSON.parse(savedUser)
        } catch (e) {
          console.error('Failed to parse saved user data:', e)
        }
      }
    } else {
      // 服务端：从 Cookie 读取
      const cookie = useCookie(TOKEN_KEY)
      if (cookie.value) {
        token.value = cookie.value
      }
    }
  }

  /**
   * 设置认证信息
   */
  const setAuth = (authToken: string, userData?: any) => {
    token.value = authToken

    if (userData) {
      user.value = userData
    }

    if (import.meta.client) {
      // 客户端：保存到 localStorage
      localStorage.setItem(TOKEN_KEY, authToken)
      if (userData) {
        localStorage.setItem(USER_KEY, JSON.stringify(userData))
      }
    } else {
      // 服务端：保存到 Cookie
      const cookie = useCookie(TOKEN_KEY, {
        maxAge: 60 * 60 * 24 * 7, // 7 天
        secure: true,
        sameSite: 'lax'
      })
      cookie.value = authToken
    }
  }

  /**
   * 清除认证信息
   */
  const clearAuth = () => {
    token.value = null
    user.value = null

    if (import.meta.client) {
      // 客户端：清除 localStorage
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    } else {
      // 服务端：清除 Cookie
      const cookie = useCookie(TOKEN_KEY)
      cookie.value = null
    }
  }

  /**
   * 获取当前 Token
   */
  const getToken = () => {
    return token.value
  }

  /**
   * 检查 Token 是否过期（简单实现）
   */
  const isTokenExpired = () => {
    if (!token.value) return true

    try {
      // JWT token 解析（简单实现，仅检查过期时间）
      const payload = JSON.parse(atob(token.value.split('.')[1]))
      const exp = payload.exp
      if (!exp) return false

      return Date.now() >= exp * 1000
    } catch (e) {
      console.error('Failed to check token expiration:', e)
      return false
    }
  }

  /**
   * 登录
   */
  const login = async (credentials: { username: string; password: string }) => {
    try {
      const http = useHttp()
      const response = await http.post('/auth/login', credentials)

      if (response.success && response.data) {
        setAuth(response.data.token, response.data.user)
        return { success: true }
      }

      return { success: false, error: '登录失败' }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, error: '登录请求失败' }
    }
  }

  /**
   * 登出
   */
  const logout = () => {
    clearAuth()
    if (import.meta.client) {
      navigateTo('/login')
    }
  }

  // 初始化
  onMounted(() => {
    initializeAuth()
  })

  return {
    // 状态
    token: readonly(token),
    user: readonly(user),
    isAuthenticated,

    // 方法
    setAuth,
    clearAuth,
    getToken,
    isTokenExpired,
    login,
    logout,
    initializeAuth
  }
})
