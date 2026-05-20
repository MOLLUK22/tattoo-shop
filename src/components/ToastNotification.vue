<template>
  <Transition name="toast">
    <div v-if="showToast" class="toast-notification" :class="toastType">
      <span class="toast-icon">{{ toastType === 'success' ? '✅' : (toastType === 'error' ? '❌' : 'ℹ️') }}</span>
      <span class="toast-message">{{ toastMessage }}</span>
    </div>
  </Transition>
</template>

<script setup>
import { useModal } from '../composables/useModal'

const { showToast, toastMessage, toastType } = useModal()
</script>

<style scoped>
.toast-notification {
  position: fixed;
  bottom: 30px;
  right: 30px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  border-left: 4px solid;
  z-index: 2100;
  animation: slideInRight 0.3s ease;
}
.toast-notification.success {
  border-left-color: #4caf50;
}
.toast-notification.error {
  border-left-color: #f44336;
}
.toast-notification.info {
  border-left-color: #2196f3;
}
.toast-icon {
  font-size: 1.2rem;
}
.toast-message {
  color: var(--text-primary);
  font-size: 0.95rem;
}
.toast-enter-active, .toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from, .toast-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
</style>