<!-- о компании -->
 <template>
  <div class="about-page container">
    <h1 class="section-title">О компании</h1>
    
    <div class="about-hero">
      <div class="about-hero-content">
        <h2>INK TATTOO – первый интернет-магазин тату товаров в России</h2>
        <p>Мы работаем с 1999 года и являемся пионерами в области продажи профессионального оборудования для татуировок. За это время мы заслужили доверие тысяч мастеров по всей стране и продолжаем развиваться вместе с индустрией.</p>
      </div>
    </div>
    
    <div class="about-grid">
      <div class="about-card">
        <span class="about-icon">🎯</span>
        <h3>Наша миссия</h3>
        <p>Обеспечить мастеров и любителей качественным оборудованием и расходными материалами по доступным ценам.</p>
      </div>
      
      <div class="about-card">
        <span class="about-icon">⭐</span>
        <h3>27 лет опыта</h3>
        <p>За это время мы помогли тысячам мастеров найти идеальное оборудование и начать свой путь в тату-индустрии.</p>
      </div>
      
      <div class="about-card">
        <span class="about-icon">🤝</span>
        <h3>Надежность</h3>
        <p>Мы дорожим своей репутацией и предлагаем только оригинальную продукцию от ведущих мировых брендов.</p>
      </div>
    </div>
    
    <div class="info-block">
      <h2 class="text-center">Продукция именитых брендов по доступным ценам – все это «INK TATTOO»!</h2>
      <p class="text-center">
        В нашем ассортименте представлены товары от ведущих производителей: 
        Eternal, Intenze, Kuro Sumi, Dynamic, Starbrite, World Famous, Cheyenne, FK Irons и многих других.
        Мы гарантируем подлинность всей продукции и предоставляем официальную гарантию.
      </p>
    </div>
    
    <div class="advantages-section">
      <h2 class="section-title">Наши преимущества</h2>
      <div class="advantages-grid">
        <div class="advantage-item">
          <span class="advantage-number">01</span>
          <h4>Широкий ассортимент</h4>
          <p>Более 5000 товаров для тату и пирсинга</p>
        </div>
        <div class="advantage-item">
          <span class="advantage-number">02</span>
          <h4>Оригинальная продукция</h4>
          <p>Только сертифицированные товары</p>
        </div>
        <div class="advantage-item">
          <span class="advantage-number">03</span>
          <h4>Быстрая доставка</h4>
          <p>По всей России и странам СНГ</p>
        </div>
        <div class="advantage-item">
          <span class="advantage-number">04</span>
          <h4>Профессиональная консультация</h4>
          <p>Поможем с выбором оборудования</p>
        </div>
      </div>
    </div>
    
    <!-- Реквизиты -->
    <div class="details-section">
      <h2 class="section-title">Реквизиты компании</h2>
      <div class="details-grid">
        <div class="detail-item">
          <span class="detail-label">ООО «ИНК ТАТТУ»</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">ИНН:</span>
          <span class="detail-value">7712345678</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">КПП:</span>
          <span class="detail-value">771201001</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">ОГРН:</span>
          <span class="detail-value">1234567890123</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Юридический адрес:</span>
          <span class="detail-value">г. Москва, ул. Красносельская, д. 13</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about-page {
  padding: var(--spacing-xl) 0;
}

.about-hero {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  margin-bottom: var(--spacing-xl);
  text-align: center;
}

.about-hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.about-hero h2 {
  margin-bottom: var(--spacing-md);
  color: var(--warm-sand);
}

.about-hero p {
  font-size: 1.1rem;
  color: var(--text-primary);
}

.about-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-xl);
}

.about-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  text-align: center;
  transition: all var(--transition-normal);
}

.about-card:hover {
  transform: translateY(-4px);
  border-color: var(--warm-sand);
  box-shadow: var(--shadow-md);
}

.about-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: var(--spacing-md);
}

.about-card h3 {
  margin-bottom: var(--spacing-sm);
  color: var(--warm-sand);
}

.about-card p {
  color: var(--text-secondary);
  line-height: 1.6;
}

.advantages-section {
  margin: var(--spacing-xl) 0;
}

.advantages-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}

.advantage-item {
  text-align: center;
}

.advantage-number {
  font-size: 3rem;
  font-weight: 700;
  color: var(--warm-sand);
  opacity: 0.3;
  display: block;
  margin-bottom: var(--spacing-xs);
}

.advantage-item h4 {
  margin-bottom: var(--spacing-xs);
  color: var(--text-primary);
}

.advantage-item p {
  color: var(--text-secondary);
  font-size: 0.95rem;
}

.details-section {
  margin-top: var(--spacing-xl);
}

.details-grid {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-md);
}

.detail-item {
  display: flex;
  flex-direction: column;
}

.detail-label {
  font-weight: 600;
  color: var(--warm-sand);
  margin-bottom: 4px;
}

.detail-value {
  color: var(--text-primary);
}

.text-center {
  text-align: center;
}

@media (max-width: 768px) {
  .about-grid,
  .advantages-grid {
    grid-template-columns: 1fr;
  }
  
  .details-grid {
    grid-template-columns: 1fr;
  }
}
</style>