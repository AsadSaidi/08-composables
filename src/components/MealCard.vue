<script setup>
const props = defineProps({
    meal: Object
})
</script>
<template>
    <div class="meal-card">
        <img :src="meal.strMealThumb" :alt="meal.strMeal" class="meal-img" />
        <div class="meal-info">
            <h2>{{ meal.strMeal }}</h2>
            <p class="meal-meta">
                <span class="badge">{{ meal.strArea }}</span>
                <span class="badge">{{ meal.strCategory }}</span>
            </p>
            <RouterLink class="meal-boto" :to="`/meal/${meal.idMeal}`">Veure Recepta</RouterLink>
        </div>
    </div>
</template>
<style scoped>
.meal-card {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    background: #fff;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    border-radius: 16px;
    padding: 18px 28px 18px 18px; /* Mejor padding: más espacio a la derecha */
    transition: transform 0.15s, box-shadow 0.15s;
    width: 100%;
    min-height: 180px;
    box-sizing: border-box;
    gap: 28px; /* Más separación entre imagen e info */
}
.meal-card:hover {
    transform: translateY(-4px) scale(1.02);
    box-shadow: 0 6px 20px rgba(0,0,0,0.13);
}
.meal-img {
    width: 170px;
    height: 130px;
    object-fit: cover;
    border-radius: 12px;
    margin-bottom: 0;
    box-shadow: 0 2px 8px rgba(0,0,0,0.07);
    flex-shrink: 0;
}
.meal-info {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    justify-content: center;
    padding: 0 8px; /* Añade un poco de espacio lateral interno */
}
h2 {
    font-size: 1.5rem;
    font-weight: bold;
    margin: 0 0 10px 0;
    text-align: left;
    padding-bottom: 2px;
}
.meal-meta {
    margin-bottom: 16px;
    display: flex;
    gap: 8px;
}
.badge {
    background: #e0e7ff;
    color: #3730a3;
    border-radius: 8px;
    padding: 4px 12px;
    font-size: 0.95rem;
    font-weight: 500;
}
.meal-boto {
    padding: 9px 22px;
    background: linear-gradient(90deg, #22c55e 60%, #16a34a 100%);
    color: #fff;
    border: none;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 600;
    text-decoration: none;
    transition: background 0.2s, box-shadow 0.2s;
    box-shadow: 0 2px 6px rgba(34,197,94,0.12);
    margin-top: 8px;
    cursor: pointer;
    outline: none;
    display: inline-block;
}
.meal-boto:hover {
    background: linear-gradient(90deg, #16a34a 60%, #22c55e 100%);
    box-shadow: 0 4px 12px rgba(34,197,94,0.18);
}
</style>