<template>
  <div class="page-container meal-detail">
    <p v-if="loading" class="loading">Carregant recepta...</p>
    <p v-if="error" class="error">{{ error }}</p>

    <div v-if="meal" class="meal-card">
      <img
        :src="meal.strMealThumb"
        :alt="meal.strMeal"
        class="meal-image"
      />
      
      <div class="meal-content">
        <h1 class="meal-title">{{ meal.strMeal }}</h1>

        <div class="section">
          <h2>Ingredients</h2>
          <div class="ingredients-grid">
            <div 
              v-for="(item, index) in listaIngredientesd" 
              :key="index"
              class="ingredient-item"
            >
              <span class="ingredient-name">{{ item.ingredient }}</span>
              <span class="ingredient-measure">{{ item.measure }}</span>
            </div>
          </div>
        </div>

        <div class="section">
          <h2>Instruccions</h2>
          <p class="instructions">{{ meal.strInstructions }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useFetch } from '@/composables/useFetch'

const route = useRoute()
const { meal, loading, error, fetchDataById } = useFetch()

onMounted(() => fetchDataById(route.params.id))
watch(() => route.params.id, newId => fetchDataById(newId))

const listaIngredientesd = computed(() => {
  if (!meal.value) return []

  const list = []
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal.value[`strIngredient${i}`]
    const measure = meal.value[`strMeasure${i}`]

    if (ingredient && ingredient.trim()) {
      list.push({ ingredient, measure })
    }
  }
  return list
})
</script>

<style scoped>
.page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  background: #fafafa;
  min-height: 100vh;
}

.loading,
.error {
  text-align: center;
  font-size: 1.2rem;
  padding: 2rem;
  border-radius: 12px;
  margin: 2rem auto;
  max-width: 500px;
}

.loading {
  background: #fff3cd;
  color: #856404;
}

.error {
  background: #f8d7da;
  color: #721c24;
}

.meal-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.meal-image {
  width: 100%;
  height: 400px;
  object-fit: cover;
  display: block;
}

.meal-content {
  padding: 2.5rem;
}

.meal-title {
  font-size: 2.8rem;
  font-weight: bold;
  color: #1a1a1a;
  margin: 0 0 2rem 0;
  line-height: 1.2;
}

.section {
  margin-bottom: 3rem;
}

.section:last-child {
  margin-bottom: 0;
}

h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 1.5rem 0;
  padding-bottom: 0.75rem;
  border-bottom: 3px solid #ff6b6b;
  display: inline-block;
}

.ingredients-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
}

.ingredient-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.25rem;
  background: #f8f9fa;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.ingredient-item:hover {
  background: #e9ecef;
  transform: translateY(-2px);
}

.ingredient-name {
  font-weight: 500;
  color: #2c3e50;
  font-size: 0.95rem;
}

.ingredient-measure {
  color: #666;
  font-size: 0.9rem;
  text-align: right;
  margin-left: 1rem;
}

.instructions {
  line-height: 1.8;
  color: #444;
  font-size: 1.05rem;
  white-space: pre-line;
  text-align: justify;
}

/* Responsive */
@media (max-width: 768px) {
  .page-container {
    padding: 1rem 0.5rem;
  }

  .meal-image {
    height: 250px;
  }

  .meal-content {
    padding: 1.5rem;
  }

  .meal-title {
    font-size: 2rem;
  }

  h2 {
    font-size: 1.3rem;
  }

  .ingredients-grid {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }

  .ingredient-item {
    padding: 0.85rem 1rem;
  }

  .instructions {
    font-size: 1rem;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .ingredients-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>