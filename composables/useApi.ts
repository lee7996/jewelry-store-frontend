/**
 * API 连接测试和使用的组合式函数
 */

export const useApi = () => {
  const config = useRuntimeConfig()

  /**
   * 获取 API 基础 URL
   */
  const apiBase = computed(() => config.public.apiBase)

  /**
   * 测试 API 连接
   */
  const testConnection = async () => {
    try {
      const response = await $fetch(`${apiBase.value}/frontend/products`)
      console.log('API 连接测试成功:', response)
      return { success: true, data: response }
    } catch (error) {
      console.error('API 连接测试失败:', error)
      return { success: false, error }
    }
  }

  /**
   * 通用 API 请求函数
   */
  const apiCall = async (endpoint: string, options: any = {}) => {
    try {
      const url = endpoint.startsWith('http')
        ? endpoint
        : `${apiBase.value}${endpoint}`

      const response = await $fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        }
      })

      return { success: true, data: response }
    } catch (error) {
      console.error('API 请求失败:', error)
      return { success: false, error }
    }
  }

  /**
   * 获取产品列表
   */
  const getProducts = async () => {
    return apiCall('/frontend/products')
  }

  /**
   * 获取产品详情
   */
  const getProductById = async (id: string) => {
    return apiCall(`/frontend/products/${id}`)
  }

  return {
    apiBase,
    testConnection,
    apiCall,
    getProducts,
    getProductById
  }
}
