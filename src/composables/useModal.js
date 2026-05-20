import { ref } from 'vue'

const showConfirmModal = ref(false)
const confirmOptions = ref({
  title: 'Подтверждение',
  message: 'Вы уверены?',
  onConfirm: null,
  onCancel: null
})

const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref('success')
let toastTimeout = null

export function useModal() {
  const showNotification = (message, type = 'success') => {
    if (toastTimeout) clearTimeout(toastTimeout)
    toastMessage.value = message
    toastType.value = type
    showToast.value = true
    toastTimeout = setTimeout(() => {
      showToast.value = false
    }, 3000)
  }

  const showConfirm = (message, onConfirm, onCancel = null, title = 'Подтверждение') => {
    confirmOptions.value = {
      title,
      message,
      onConfirm: () => {
        showConfirmModal.value = false
        if (onConfirm) onConfirm()
      },
      onCancel: () => {
        showConfirmModal.value = false
        if (onCancel) onCancel()
      }
    }
    showConfirmModal.value = true
  }

  const closeConfirm = () => {
    showConfirmModal.value = false
  }

  return {
    showConfirmModal,
    confirmOptions,
    showToast,
    toastMessage,
    toastType,
    showNotification,
    showConfirm,
    closeConfirm
  }
}