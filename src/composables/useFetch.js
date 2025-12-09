import { onMounted, ref } from "vue";

export function useFetch(ur){
    const data = ref(null)
    const error = ref(null)
    const loading = ref(false)

    const fetchData = async ()=> {
        loading.value = true
        error.value = null

        try {
            const res = await fetch(url.value)
            if(!res.ok){
                throw new Error('Error de la peticio' + res.status)
            }

            data.value = res
        } catch (err) {
            error.value = err.message
        } finally {
            loading.value = false
        }
    }

    onMounted(fetchData)

    return { data, error, loading, fetchData}
}