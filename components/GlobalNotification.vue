<template>
  <Teleport to="body">
    <TransitionGroup
      tag="div"
      name="notification"
      class="fixed top-4 right-4 z-50 flex flex-col gap-2"
    >
      <div
        v-for="notification in notifications"
        :key="notification.id"
        class="min-w-[300px] max-w-md p-4 rounded-lg shadow-lg"
        :class="[
          notification.type === 'error' ? 'bg-red-500 text-white' :
          notification.type === 'success' ? 'bg-green-500 text-white' :
          notification.type === 'warning' ? 'bg-yellow-500 text-white' :
          'bg-blue-500 text-white'
        ]"
      >
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-start gap-3">
            <!-- 图标 -->
            <component
              :is="getIcon(notification.type)"
              :size="20"
              class="flex-shrink-0 mt-0.5"
            />

            <!-- 内容 -->
            <div class="flex-1">
              <h4
                v-if="notification.title"
                class="font-semibold text-sm mb-1"
              >
                {{ notification.title }}
              </h4>
              <p class="text-sm">
                {{ notification.message }}
              </p>
            </div>
          </div>

          <!-- 关闭按钮 -->
          <button
            @click="removeNotification(notification.id)"
            class="flex-shrink-0 hover:opacity-80 transition-opacity"
          >
            <X :size="16" />
          </button>
        </div>

        <!-- 进度条 -->
        <div
          v-if="notification.duration"
          class="absolute bottom-0 left-0 h-1 bg-white/30 transition-all duration-1000 ease-linear"
          :style="{ width: '100%' }"
          :class="{ 'animate-progress': notification.duration }"
        />
      </div>
    </TransitionGroup>
  </Teleport>
</template>

<script setup lang="ts">
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-vue-next'

interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title?: string
  message: string
  duration?: number
}

const notifications = ref<Notification[]>([])

const getIcon = (type: Notification['type']) => {
  const icons = {
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertTriangle,
    info: Info
  }
  return icons[type]
}

const addNotification = (notification: Omit<Notification, 'id'>) => {
  const id = `notification-${Date.now()}-${Math.random()}`
  const newNotification: Notification = {
    id,
    ...notification
  }

  notifications.value.push(newNotification)

  // 自动移除
  if (notification.duration && notification.duration > 0) {
    setTimeout(() => {
      removeNotification(id)
    }, notification.duration)
  }

  return id
}

const removeNotification = (id: string) => {
  const index = notifications.value.findIndex(n => n.id === id)
  if (index > -1) {
    notifications.value.splice(index, 1)
  }
}

const showSuccess = (message: string, title?: string, duration = 3000) => {
  return addNotification({ type: 'success', message, title, duration })
}

const showError = (message: string, title?: string, duration = 5000) => {
  return addNotification({ type: 'error', message, title, duration })
}

const showWarning = (message: string, title?: string, duration = 3000) => {
  return addNotification({ type: 'warning', message, title, duration })
}

const showInfo = (message: string, title?: string, duration = 3000) => {
  return addNotification({ type: 'info', message, title, duration })
}

// 暴露方法给全局使用
defineExpose({
  showSuccess,
  showError,
  showWarning,
  showInfo,
  addNotification,
  removeNotification
})

// 提供全局方法
if (import.meta.client) {
  (window as any).$notification = {
    showSuccess,
    showError,
    showWarning,
    showInfo
  }
}
</script>

<style scoped>
/* 动画效果 */
.notification-enter-active,
.notification-leave-active {
  transition: all 0.3s ease;
}

.notification-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.notification-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

.notification-move {
  transition: transform 0.3s ease;
}

/* 进度条动画 */
@keyframes progress {
  from {
    width: 100%;
  }
  to {
    width: 0%;
  }
}

.animate-progress {
  animation: progress linear forwards;
}
</style>
