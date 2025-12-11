<script setup>
import MealCard from '@/components/MealCard.vue';
import { useFetch } from '@/composables/useFetch';
import { ref, watch } from 'vue';

const query = ref('chicken')
const url = ref(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query.value}`)

const {data, error, loading, fetchData} = useFetch(url)

const handleSearch = () => {
  url.value = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query.value}`;
  fetchData()
}
</script>

<template>
  <main>
    <header class="main-header">
      <div class="header-content">
        <h1>🍽️ Buscador de Receptes</h1>
        <p class="subtitle">Descobreix plats de tot el món i consulta la seva recepta!</p>
      </div>
    </header>

    <div class="search-section">
      <div class="search-bar">
        <div class="input-wrapper">
          <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input 
            v-model="query" 
            placeholder="Cerca un plat... (ex: chicken, pasta, beef)"
            @keyup.enter="handleSearch"
            class="input-search"
          >
        </div>
        <button @click="handleSearch" class="search-btn">
          <span>Cercar</span>
        </button>
      </div>
    </div>

    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
      <p>Carregant receptes...</p>
    </div>

    <div v-if="error" class="error-state">
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
      <p>{{ error }}</p>
    </div>

    <div v-if="data && data.meals && data.meals.length" class="results-section">
      <div class="results-header">
        <p class="results-count">{{ data.meals.length }} plats trobats</p>
      </div>
      <div class="container">
        <MealCard 
          v-for="meal in data.meals" 
          :meal="meal" 
          :key="meal.idMeal"
          class="meal-card"
        />
      </div>
    </div>

    <div v-else-if="data && (!data.meals || !data.meals.length) && !loading" class="no-result">
      <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="8" y1="15" x2="16" y2="15"></line>
        <line x1="9" y1="9" x2="9.01" y2="9"></line>
        <line x1="15" y1="9" x2="15.01" y2="9"></line>
      </svg>
      <h3>No s'han trobat plats</h3>
      <p>Prova amb un altre terme de cerca</p>
    </div>
  </main>
</template>

<style scoped>
main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px 64px;
  background: linear-gradient(to bottom, #f0fdf4 0%, #f7f8fa 300px);
  min-height: 100vh;
}

.main-header {
  margin-bottom: 40px;
  text-align: center;
}

.header-content {
  display: inline-block;
  position: relative;
}

h1 {
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0 0 12px 0;
  letter-spacing: -1px;
  animation: fadeInDown 0.6s ease-out;
}

.subtitle {
  font-size: 1.15rem;
  color: #64748b;
  margin: 0;
  font-weight: 500;
  animation: fadeInUp 0.6s ease-out 0.2s both;
}

.search-section {
  margin-bottom: 48px;
  animation: fadeInUp 0.6s ease-out 0.3s both;
}

.search-bar {
  display: flex;
  gap: 12px;
  max-width: 700px;
  margin: 0 auto;
  align-items: stretch;
}

.input-wrapper {
  flex: 1;
  position: relative;
}

.input-search {
  width: 500px;
}

.search-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
  pointer-events: none;
}

input {
  width: 100%;
  padding: 14px 16px 14px 48px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 1.05rem;
  outline: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

input:focus {
  border-color: #22c55e;
  background: #f0fdf4;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1), 0 4px 12px rgba(0, 0, 0, 0.08);
  transform: translateY(-1px);
}

input::placeholder {
  color: #94a3b8;
}

.search-btn {
  padding: 14px 32px;
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 1.05rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.25);
  white-space: nowrap;
  flex-shrink: 0;
  height: auto;
}

.search-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(34, 197, 94, 0.35);
}

.search-btn:active {
  transform: translateY(0);
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  animation: fadeIn 0.3s ease-out;
}

.spinner {
  width: 48px;
  height: 48px;
  border: 4px solid #e2e8f0;
  border-top-color: #22c55e;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 20px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-state p {
  font-size: 1.1rem;
  color: #64748b;
  font-weight: 500;
}

.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  animation: fadeIn 0.3s ease-out;
}

.error-state svg {
  color: #ef4444;
  margin-bottom: 16px;
}

.error-state p {
  font-size: 1.15rem;
  color: #ef4444;
  font-weight: 600;
}

.results-section {
  animation: fadeIn 0.4s ease-out;
}

.results-header {
  margin-bottom: 24px;
  text-align: center;
}

.results-count {
  font-size: 1rem;
  color: #64748b;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

.meal-card {
  animation: fadeInUp 0.4s ease-out backwards;
}

.meal-card:nth-child(1) { animation-delay: 0.05s; }
.meal-card:nth-child(2) { animation-delay: 0.1s; }
.meal-card:nth-child(3) { animation-delay: 0.15s; }
.meal-card:nth-child(4) { animation-delay: 0.2s; }
.meal-card:nth-child(5) { animation-delay: 0.25s; }
.meal-card:nth-child(6) { animation-delay: 0.3s; }

.no-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  animation: fadeIn 0.3s ease-out;
}

.no-result svg {
  color: #cbd5e1;
  margin-bottom: 24px;
}

.no-result h3 {
  font-size: 1.5rem;
  color: #334155;
  margin: 0 0 8px 0;
  font-weight: 700;
}

.no-result p {
  font-size: 1.05rem;
  color: #94a3b8;
  margin: 0;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  main {
    padding: 24px 16px 48px;
  }

  h1 {
    font-size: 1.75rem;
  }

  .subtitle {
    font-size: 1rem;
  }

  .search-section {
    margin-bottom: 32px;
  }

  .search-bar {
    flex-direction: column;
  }

  .search-btn {
    width: 100%;
    padding: 14px 24px;
  }

  .container {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}

@media (max-width: 480px) {
  main {
    padding: 20px 12px 40px;
  }

  h1 {
    font-size: 1.5rem;
  }

  .subtitle {
    font-size: 0.95rem;
  }

  input {
    font-size: 1rem;
    padding: 12px 16px 12px 44px;
  }

  .search-btn {
    font-size: 1rem;
    padding: 12px 20px;
  }
}
</style>

<style>
body, #app {
  margin: 0;
  padding: 0;
  background: #f7f8fa;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}
</style>