/**
 * 纯净的 HTTP 请求封装
 * 只提供基础的网络请求功能，无任何外部依赖
 */

interface HttpOptions {
  headers?: Record<string, string | undefined>
  params?: Record<string, any>
  data?: any
  timeout?: number
}

export interface HttpResponse<T = any> {
  success: boolean
  data: T | undefined
  error?: string
  code?: number
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

/**
 * HTTP 状态码对应的错误消息
 */
const ERROR_MESSAGES: Record<number, string> = {
  400: '请求参数错误',
  401: '未授权，请重新登录',
  403: '无权限访问',
  404: '请求的资源不存在',
  405: '请求方法不允许',
  408: '请求超时',
  500: '服务器内部错误',
  502: '网关错误',
  503: '服务不可用',
  504: '网关超时'
}

export const useHttp = () => {
  const config = useRuntimeConfig()

  /**
   * 获取 API 基础 URL
   */
  const getApiBase = (): string => {
    return (config.public.apiBase as string) || ''
  }

  /**
   * 构建 URL
   */
  const buildUrl = (endpoint: string, params?: Record<string, any>): string => {
    // 如果是完整 URL，直接使用
    if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
      const url = new URL(endpoint)
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            url.searchParams.append(key, String(value))
          }
        })
      }
      return url.toString()
    }

    // 使用代理路径（空字符串）或配置的 API 基础 URL
    const apiBase = endpoint.startsWith('/api') ? '' : getApiBase()
    let url = `${apiBase}${endpoint}`

    // 添加查询参数
    if (params) {
      const searchParams = new URLSearchParams()
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, String(value))
        }
      })

      if (searchParams.toString()) {
        url += `?${searchParams.toString()}`
      }
    }

    return url
  }

  /**
   * 获取请求头
   */
  const getHeaders = (customHeaders: Record<string, string | undefined> = {}): Record<string, string> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...Object.fromEntries(
        Object.entries(customHeaders).filter(([, v]) => v !== undefined && v !== null)
      ) as Record<string, string>
    }

    // 从 cookie 读取 token
    const tokenCookie = useCookie('auth_token')
    if (tokenCookie.value) {
      headers.Authorization = `Bearer ${tokenCookie.value}`
    }

    return headers
  }

  /**
   * 核心请求方法
   */
  const request = async (
    method: HttpMethod,
    endpoint: string,
    options: HttpOptions = {}
  ): Promise<HttpResponse> => {
    try {
      const { headers = {}, params, data, timeout = 30000 } = options

      const url = buildUrl(endpoint, params)
      const requestHeaders = getHeaders(headers)

      // 处理 FormData
      if (typeof FormData !== 'undefined' && data instanceof FormData) {
        delete requestHeaders['Content-Type']
      }

      const requestConfig: any = {
        method,
        headers: requestHeaders,
        timeout
      }

      // 添加请求体
      if (data && method !== 'GET') {
        requestConfig.body = data
      }

      // 发起请求
      const response = await $fetch(url, requestConfig)

      return {
        success: true,
        data: response
      }

    } catch (error: any) {
      // 错误处理
      console.error('HTTP Request Error:', error)

      let errorMessage = '请求失败，请稍后重试'
      let statusCode = 0

      // 处理不同类型的错误
      if (error?.name === 'AbortError') {
        errorMessage = '请求已取消'
      } else if (error?.name === 'TimeoutError') {
        errorMessage = '请求超时，请检查网络连接'
        statusCode = 408
      } else if (error?.statusCode || error?.response?.status) {
        statusCode = error.statusCode || error.response?.status || 0
        const payloadMessage = error.data?.message || error.data?.error
        errorMessage = payloadMessage || ERROR_MESSAGES[statusCode] || errorMessage
      } else if (error?.message) {
        errorMessage = error.message
      }

      return {
        success: false,
        data: undefined,
        error: errorMessage,
        code: statusCode
      }
    }
  }

  /**
   * GET 请求
   */
  const get = (endpoint: string, options: Omit<HttpOptions, 'data'> = {}): Promise<HttpResponse> => {
    return request('GET', endpoint, options)
  }

  /**
   * POST 请求
   */
  const post = (endpoint: string, data: any, options: HttpOptions = {}): Promise<HttpResponse> => {
    return request('POST', endpoint, { ...options, data })
  }

  /**
   * PUT 请求
   */
  const put = (endpoint: string, data: any, options: HttpOptions = {}): Promise<HttpResponse> => {
    return request('PUT', endpoint, { ...options, data })
  }

  /**
   * DELETE 请求
   */
  const del = (endpoint: string, options: HttpOptions = {}): Promise<HttpResponse> => {
    return request('DELETE', endpoint, options)
  }

  /**
   * PATCH 请求
   */
  const patch = (endpoint: string, data: any, options: HttpOptions = {}): Promise<HttpResponse> => {
    return request('PATCH', endpoint, { ...options, data })
  }

  return {
    get,
    post,
    put,
    del,
    patch,
    request,
    buildUrl,
    getHeaders
  }
}
