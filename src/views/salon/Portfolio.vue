<template>
  <div class="portfolio">
    <h2>Портфолио работ</h2>
    <div class="portfolio-grid">
      <PortfolioItem v-for="item in portfolio" :key="item.id" :item="item" />
    </div>
  </div>
</template>

<script setup>
import { usePortfolio } from '../../composables/usePortfolio'
import PortfolioItem from '../../components/PortfolioItem.vue'

const { portfolio } = usePortfolio()
</script>