<template>
  <div class="search-bar">
    <input 
      type="text" 
      placeholder="🔍 Поиск товаров..." 
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
    />
  </div>
</template>

<script setup>
defineProps(['modelValue'])
defineEmits(['update:modelValue'])
</script>