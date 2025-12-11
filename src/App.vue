<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <div class="wrapper">
      <h1>Receptari Vue + TheMealDB</h1>
      <nav>
        <RouterLink to="/">Home</RouterLink>
      </nav>
    </div>
  </header>
  <RouterView />
</template>

<style scoped>
header {
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  padding: 0;
  box-shadow: 0 4px 20px rgba(34, 197, 94, 0.15);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
}

.wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

h1 {
  color: #fff;
  font-size: 1.75rem;
  font-weight: 800;
  margin: 0;
  letter-spacing: -0.5px;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 8px;
}

nav {
  display: flex;
  gap: 12px;
}

nav a {
  color: #fff;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  padding: 10px 20px;
  border-radius: 10px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

nav a::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.1);
  transform: translateX(-100%);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}

nav a:hover::before {
  transform: translateX(0);
}

nav a:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

nav a.router-link-exact-active {
  background: #fff;
  color: #16a34a;
  box-shadow: 0 4px 16px rgba(34, 197, 94, 0.2);
  transform: translateY(-1px);
}

nav a.router-link-exact-active::before {
  display: none;
}

nav a.router-link-exact-active:hover {
  background: #fff;
  color: #15803d;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(34, 197, 94, 0.25);
}

@media (max-width: 768px) {
  .wrapper {
    flex-direction: column;
    align-items: flex-start;
    padding: 16px 20px;
    gap: 12px;
  }
  
  h1 {
    font-size: 1.35rem;
  }
  
  nav {
    width: 100%;
    gap: 8px;
  }
  
  nav a {
    font-size: 0.95rem;
    padding: 8px 16px;
  }
}

@media (max-width: 480px) {
  .wrapper {
    padding: 12px 16px;
  }
  
  h1 {
    font-size: 1.15rem;
  }
  
  nav a {
    font-size: 0.9rem;
    padding: 7px 14px;
  }
}
</style>