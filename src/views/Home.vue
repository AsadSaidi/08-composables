<script setup>
import { computed, ref } from 'vue';
const query = ref('chicken')

const handleSearch = computed(()=> {
  
})
</script>

<template>
  <main>
    <div>
      <input v-model="query" placeholder="Cerca una resposta...">
      <div>
        <p>{{ query }}</p>
      </div>
    </div>
  </main>
</template>
