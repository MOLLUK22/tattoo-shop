<template>
  <div class="contacts container">
    <h1 class="section-title">Контакты</h1>
    <div class="contacts-grid">
      <div class="contacts-info card">
        <h3>📍 Адрес</h3>
        <p>ул. Татуировочная, д. 13</p>
        
        <h3>📞 Телефон</h3>
        <p>+7 (999) 123-45-67</p>
        
        <h3>✉️ Email</h3>
        <p>info@tattoo-shop.ru</p>
        
        <h3>⏰ Часы работы</h3>
        <p>ежедневно 10:00 - 22:00</p>
        
        <h3>🚇 Как проехать</h3>
        <p>м. Татуировочная, выход 2, 5 минут пешком</p>
      </div>
      
      <div class="contacts-map card">
        <h3>Мы на карте</h3>
        <div class="map-placeholder">
          🗺️ ЗДЕСЬ БУДЕТ КАРТА
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.contacts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-md);
  margin-top: var(--spacing-md);
}
.contacts-info h3 {
  color: var(--neon-pink);
  margin-top: var(--spacing-md);
  margin-bottom: var(--spacing-xs);
}
.contacts-info h3:first-child {
  margin-top: 0;
}
.map-placeholder {
  background: var(--bg-primary);
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  font-size: 2rem;
  opacity: 0.7;
}
@media (max-width: 768px) {
  .contacts-grid {
    grid-template-columns: 1fr;
  }
}
</style>