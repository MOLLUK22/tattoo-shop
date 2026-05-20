<template>
  <div class="not-found">
    <div class="container">
      <h1>404</h1>
      <h2>Страница не найдена</h2>
      <p>Возможно, она была удалена или вы ошиблись в адресе</p>
      <router-link to="/" class="btn btn-primary btn-large">На главную</router-link>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.not-found h1 {
  font-size: 8rem;
  color: var(--neon-pink);
  animation: glitch 3s infinite;
  margin-bottom: 0;
}
.not-found h2 {
  font-size: 2rem;
  margin-bottom: var(--spacing-md);
}
.not-found p {
  margin-bottom: var(--spacing-lg);
  opacity: 0.8;
}
</style>