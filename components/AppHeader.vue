<script setup>
const route = useRoute()
const menuOpen = ref(false)

const links = [
  { to: '/', label: 'Главная' },
  { to: '/specialties', label: 'Специальности' },
  { to: '/universities', label: 'Вузы' },
  { to: '/vacancies', label: 'Работодатели' },
  { to: '/test', label: 'Профориентация' },
  { to: '/profile', label: 'Личный кабинет' }
]

const isActive = (to) => {
  if (to === '/') return route.path === '/'
  return route.path.startsWith(to)
}
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <NuxtLink to="/" class="brand" @click="menuOpen = false">
        <span class="brand-mark" aria-hidden="true">КН</span>
        <span class="brand-text">Карьерный <b>навигатор</b></span>
      </NuxtLink>

      <button
        class="burger"
        :class="{ open: menuOpen }"
        aria-label="Открыть меню"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <span /><span /><span />
      </button>

      <nav class="main-nav" :class="{ open: menuOpen }" @click="menuOpen = false">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="nav-link"
          :class="{ active: isActive(link.to) }"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
