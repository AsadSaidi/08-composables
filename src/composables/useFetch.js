import { onMounted, ref } from "vue";

export function useFetch(url) {
    const data = ref(null);
    const meal = ref(null)
    const error = ref(null);
    const loading = ref(false);

    const fetchData = async () => {
        loading.value = true;
        error.value = null;

        try {
            const res = await fetch(url.value);
            if (!res.ok) {
                throw new Error('Error de la petició ' + res.status);
            }
            data.value = await res.json();
        } catch (err) {
            error.value = err.message;
        } finally {
            loading.value = false;
        }
    };

    const fetchDataById = async (id) => {
        loading.value = true
        error.value = null

        try {
            const res = await fetch(
                `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
            )
            const data = await res.json()
            meal.value = data.meals[0]
        } catch (err) {
            error.value = 'Error carregant la recepta'
        } finally {
            loading.value = false
        }
    }

    onMounted(fetchData);

    return { data, meal, error, loading, fetchData, fetchDataById };
}