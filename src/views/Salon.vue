<template>
  <div class="salon container">
    <h1 class="section-title">Наш <span class="accent">салон</span></h1>
    <div class="salon-info card">
      <p>📍 ул. Татуировочная, д. 13</p>
      <p>📞 +7 (999) 123-45-67</p>
      <p>⏰ ежедневно 10:00 - 22:00</p>
    </div>
    
    <nav class="salon-tabs">
      <router-link :to="{ name: 'masters' }" class="tab" :class="{ active: $route.name === 'masters' || $route.name === 'masters-list' }">
        Мастера
      </router-link>
      <router-link :to="{ name: 'portfolio-list' }" class="tab" :class="{ active: $route.name === 'portfolio-list' }">
        Портфолио
      </router-link>
      <router-link :to="{ name: 'appointment' }" class="tab" :class="{ active: $route.name === 'appointment' }">
        Запись
      </router-link>
    </nav>

    <div class="salon-content">
      <router-view />
    </div>
  </div>
</template>