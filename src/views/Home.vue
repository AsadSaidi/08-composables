<script setup>
import MealCard from '@/components/MealCard.vue';
import { useFetch } from '@/composables/useFetch';
import { computed, ref, watch } from 'vue';
const query = ref('chicken')
const url = ref(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query.value}`)

const {data, error, loading, fetchData} =  useFetch(url)

watch(query, (newQuery) => {
  url.value = `https://www.themealdb.com/api/json/v1/1/search.php?s=${newQuery}`;
  fetchData();
});

const handleSearch = ()=> {
  fetchData()
}

</script>

<template>
  <main>
    <header class="main-header">
      <h1>Buscador de Receptes</h1>
      <p class="subtitle">Descobreix plats de tot el món i consulta la seva recepta!</p>
    </header>
    <div class="search-bar">
      <input v-model="query" placeholder="Cerca una resposta...">
      <button @click="handleSearch"> Cercar </button>
    </div>
    <div v-if="loading" class="carregant">Carregant...</div>
    <div v-if="error" class="error">{{ error }}</div>
    <div v-if="data && data.meals && data.meals.length" class="container">
      <MealCard class="meal-card" v-for="meal in data.meals" :meal="meal" :key="meal.idMeal"></MealCard>
    </div>
    <div v-else-if="data && (!data.meals || !data.meals.length) && !loading" class="no-result">
      <p>No s'han trobat plats.</p>
    </div>
  </main>
</template>
<style scoped>
main {
    max-width: 1200px;
    margin: 0 auto;
    padding: 32px 18px 48px 18px;
    background: #f7f8fa;
    min-height: 100vh;
    border-radius: 18px;
    box-shadow: 0 4px 32px rgba(0,0,0,0.06);
  }
  .main-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-bottom: 28px;
    padding-top: 10px;
  }
  .logo {
    width: 70px;
    height: 70px;
    margin-bottom: 4px;
    filter: drop-shadow(0 2px 8px rgba(34,197,94,0.10));
  }
  h1 {
    font-size: 2.2rem;
    font-weight: 800;
    color: #16a34a;
    margin: 0;
    letter-spacing: -1px;
    text-align: center;
  }
  .subtitle {
    font-size: 1.1rem;
    color: #555;
    margin: 0 0 2px 0;
    text-align: center;
    font-weight: 400;
  }
  .search-bar {
    display: flex;
    flex-direction: row;
    gap: 12px;
    margin-bottom: 18px;
    justify-content: center;
    align-items: center;
  }
  input[v-model] {
    padding: 10px 16px;
    border: 1.5px solid #d1d5db;
    border-radius: 8px;
    font-size: 1.1rem;
    outline: none;
    transition: border 0.18s;
    background: #fff;
    box-shadow: 0 1px 4px rgba(0,0,0,0.03);
  }
  input[v-model]:focus {
    border: 1.5px solid #22c55e;
    background: #f0fdf4;
  }
  button {
    padding: 10px 22px;
    background: linear-gradient(90deg, #22c55e 60%, #16a34a 100%);
    color: #fff;
    border: none;
    border-radius: 8px;
    font-size: 1.1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.18s, box-shadow 0.18s;
    box-shadow: 0 2px 8px rgba(34,197,94,0.10);
  }
  button:hover {
    background: linear-gradient(90deg, #16a34a 60%, #22c55e 100%);
    box-shadow: 0 4px 16px rgba(34,197,94,0.16);
  }
  .container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
    gap: 28px 18px;
    padding: 24px 0 0 0;
    align-items: stretch;
  }
  .meal-card {
    border: none;
    box-shadow: 0 2px 8px rgba(0,0,0,0.07);
    border-radius: 16px;
    padding: 0;
    background: transparent;
    transition: box-shadow 0.18s;
  }
  .carregant, .error, .no-result {
    text-align: center;
    font-size: 1.2rem;
    margin: 32px 0 0 0;
    color: #888;
  }
  .error {
    color: #e11d48;
    font-weight: 600;
  }
  @media (max-width: 900px) {
    .container {
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 18px 10px;
    }
    main {
      padding: 18px 4px 32px 4px;
    }
    .main-header {
      margin-bottom: 18px;
    }
  }
  @media (max-width: 600px) {
    .container {
      grid-template-columns: 1fr;
      gap: 12px;
      padding: 10px 0 0 0;
    }
    main {
      padding: 8px 0 18px 0;
    }
    .main-header {
      gap: 4px;
      margin-bottom: 10px;
    }
    .logo {
      width: 48px;
      height: 48px;
    }
    h1 {
      font-size: 1.3rem;
    }
    .subtitle {
      font-size: 0.95rem;
    }
  }
</style>
