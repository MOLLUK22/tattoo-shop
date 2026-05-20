<template>
  <div v-if="showConfirmModal" class="modal-confirm-overlay" @click.self="closeConfirm">
    <div class="modal-confirm-container">
      <div class="modal-confirm-header">
        <h3>{{ confirmOptions.title }}</h3>
        <button class="modal-confirm-close" @click="closeConfirm">✕</button>
      </div>
      <div class="modal-confirm-body">
        <p>{{ confirmOptions.message }}</p>
      </div>
      <div class="modal-confirm-footer">
        <button class="btn btn-outline" @click="closeConfirm">Отмена</button>
        <button class="btn btn-primary" @click="confirmOptions.onConfirm">Подтвердить</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useModal } from '../composables/useModal'

const { showConfirmModal, confirmOptions, closeConfirm } = useModal()
</script>

<style scoped>
.modal-confirm-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}
.modal-confirm-container {
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  width: 90%;
  max-width: 500px;
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}
.modal-confirm-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--border-color);
  background: var(--bg-primary);
}
.modal-confirm-header h3 {
  margin: 0;
  color: var(--warm-sand);
}
.modal-confirm-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--text-secondary);
  line-height: 1;
}
.modal-confirm-close:hover {
  color: var(--warm-sand);
}
.modal-confirm-body {
  padding: var(--spacing-lg);
  color: var(--text-primary);
}
.modal-confirm-footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  border-top: 1px solid var(--border-color);
}
</style>