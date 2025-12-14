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
            <RouterLink :to="{ name: 'Meal', params: { id: meal.idMeal } }" class="meal-boto">Veure Recepta</RouterLink>        
    </div>
    </div>
</template>
<style scoped>
.meal-card {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    background: #fff;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
    border-radius: 16px;
    padding: 20px;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    width: 100%;
    min-height: 180px;
    box-sizing: border-box;
    gap: 24px;
    position: relative;
    overflow: hidden;
}

.meal-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(90deg, #22c55e 0%, #16a34a 100%);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.meal-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 28px rgba(34, 197, 94, 0.15);
}

.meal-card:hover::before {
    transform: scaleX(1);
}

.meal-img {
    width: 160px;
    height: 160px;
    object-fit: cover;
    border-radius: 14px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    flex-shrink: 0;
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.meal-card:hover .meal-img {
    transform: scale(1.05);
}

.meal-info {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    justify-content: center;
    gap: 12px;
}

h2 {
    font-size: 1.4rem;
    font-weight: 700;
    margin: 0;
    color: #1e293b;
    line-height: 1.3;
    letter-spacing: -0.3px;
    transition: color 0.2s ease;
}

.meal-card:hover h2 {
    color: #16a34a;
}

.meal-meta {
    margin: 0;
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}

.badge {
    background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
    color: #166534;
    border-radius: 8px;
    padding: 4px 10px;
    font-size: 0.75rem;
    font-weight: 600;
    border: 1px solid rgba(34, 197, 94, 0.2);
    transition: all 0.2s ease;
    letter-spacing: 0.3px;
}

.meal-card:hover .badge {
    background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
    border-color: rgba(34, 197, 94, 0.3);
    transform: translateY(-2px);
}

.meal-boto {
    padding: 11px 24px;
    background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
    color: #fff;
    border: none;
    border-radius: 10px;
    font-size: 1rem;
    font-weight: 700;
    text-decoration: none;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 4px 12px rgba(34, 197, 94, 0.25);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    position: relative;
    overflow: hidden;
}

.meal-boto::after {
    content: '→';
    font-size: 1.2rem;
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.meal-boto:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(34, 197, 94, 0.35);
}

.meal-boto:hover::after {
    transform: translateX(4px);
}

.meal-boto:active {
    transform: translateY(0);
}

@media (max-width: 768px) {
    .meal-card {
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 20px;
        padding: 20px;
    }

    .meal-img {
        width: 100%;
        height: 200px;
        max-width: 300px;
    }

    .meal-info {
        align-items: center;
        width: 100%;
    }

    h2 {
        font-size: 1.5rem;
        text-align: center;
    }

    .meal-meta {
        justify-content: center;
    }

    .meal-boto {
        width: 100%;
        justify-content: center;
    }
}

@media (max-width: 480px) {
    .meal-card {
        padding: 16px;
        gap: 16px;
    }

    .meal-img {
        height: 180px;
    }

    h2 {
        font-size: 1.3rem;
    }

    .badge {
        font-size: 0.8rem;
        padding: 5px 12px;
    }

    .meal-boto {
        padding: 10px 20px;
        font-size: 0.95rem;
    }
}
</style>