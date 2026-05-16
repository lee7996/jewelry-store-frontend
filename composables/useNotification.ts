/**
 * 全局通知 composable
 * 用于显示成功、错误、警告和信息消息
 */

type NotificationType = 'success' | 'error' | 'warning' | 'info'

interface NotificationOptions {
  title?: string
  message: string
  duration?: number
}

// 简单的通知实现（可以后续替换为 UI 库）
const showNotification = (
  type: NotificationType,
  options: NotificationOptions
) => {
  if (import.meta.client) {
    const { message, title, duration = 3000 } = options

    // 创建通知元素
    const notification = document.createElement('div')
    notification.className = `
      fixed top-4 right-4 z-[9999]
      min-w-[300px] max-w-md p-4 rounded-lg shadow-lg
      transform transition-all duration-300
      ${type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        type === 'warning' ? 'bg-yellow-500 text-white' :
        'bg-blue-500 text-white'}
    `

    // 创建内容
    let content = ''
    if (title) {
      content += `<h4 class="font-semibold text-sm mb-1">${title}</h4>`
    }
    content += `<p class="text-sm">${message}</p>`

    // 添加关闭按钮
    content += `
      <button class="absolute top-2 right-2 hover:opacity-80 transition-opacity">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    `

    notification.innerHTML = content

    // 添加动画
    notification.style.opacity = '0'
    notification.style.transform = 'translateX(100%)'

    document.body.appendChild(notification)

    // 触发动画
    setTimeout(() => {
      notification.style.opacity = '1'
      notification.style.transform = 'translateX(0)'
    }, 10)

    // 关闭按钮事件
    const closeBtn = notification.querySelector('button')
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        notification.style.opacity = '0'
        notification.style.transform = 'translateX(100%)'
        setTimeout(() => {
          notification.remove()
        }, 300)
      })
    }

    // 自动移除
    if (duration > 0) {
      setTimeout(() => {
        notification.style.opacity = '0'
        notification.style.transform = 'translateX(100%)'
        setTimeout(() => {
          notification.remove()
        }, 300)
      }, duration)
    }
  }
}

export const useNotification = () => {
  return {
    success: (message: string, title?: string, duration = 3000) => {
      showNotification('success', { message, title, duration })
    },

    error: (message: string, title?: string, duration = 5000) => {
      showNotification('error', { message, title, duration })
    },

    warning: (message: string, title?: string, duration = 3000) => {
      showNotification('warning', { message, title, duration })
    },

    info: (message: string, title?: string, duration = 3000) => {
      showNotification('info', { message, title, duration })
    }
  }
}
