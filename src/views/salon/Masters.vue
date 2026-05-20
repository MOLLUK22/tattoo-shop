<template>
  <div class="masters">
    <h2>Наши мастера</h2>
    <div class="masters-grid">
      <MasterCard v-for="master in masters" :key="master.id" :master="master" />
    </div>
  </div>
</template>

<script setup>
import { useMasters } from '../../composables/useMasters'
import MasterCard from '../../components/MasterCard.vue'

const { masters } = useMasters()
</script>