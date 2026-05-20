<!-- дочерние компоненты для страницы товара -->
 <template>
  <div class="product-description">
    <h3>📖 Описание</h3>
    <p>{{ product?.description || 'Описание отсутствует' }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProducts } from '../composables/useProducts'

const route = useRoute()
const { getProductById } = useProducts()
const product = computed(() => getProductById(parseInt(route.params.id)))
</script>

<style scoped>
.product-description {
  padding: var(--spacing-md);
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  margin-top: var(--spacing-md);
}
</style>