<script setup>
const { data: universities } = await useFetch('/api/universities')

const search = ref('')
const activeType = ref('all')

const filtered = computed(() => {
  const query = search.value.trim().toLowerCase()
  return (universities.value || []).filter((u) => {
    const matchesType = activeType.value === 'all' || u.type === activeType.value
    const matchesQuery =
      !query ||
      u.name.toLowerCase().includes(query) ||
      u.city.toLowerCase().includes(query)
    return matchesType && matchesQuery
  })
})
</script>

<template>
  <section class="section">
    <div class="container">
      <h1 class="page-title">Вузы и колледжи</h1>
      <p class="page-lead">
        Образовательные организации: программы подготовки, перечень вступительных экзаменов,
        бюджетные места и формируемые компетенции.
      </p>

      <div class="toolbar">
        <input
          v-model="search"
          type="search"
          class="input"
          placeholder="Поиск по названию или городу…"
          aria-label="Поиск вуза"
        />
        <div class="chips">
          <button class="chip" :class="{ active: activeType === 'all' }" @click="activeType = 'all'">Все</button>
          <button class="chip" :class="{ active: activeType === 'университет' }" @click="activeType = 'университет'">Университеты</button>
          <button class="chip" :class="{ active: activeType === 'колледж' }" @click="activeType = 'колледж'">Колледжи</button>
        </div>
      </div>

      <p v-if="filtered.length === 0" class="empty-state">По вашему запросу ничего не найдено.</p>

      <div class="list-rows">
        <NuxtLink
          v-for="university in filtered"
          :key="university.id"
          :to="`/universities/${university.id}`"
          class="list-row"
        >
          <div class="list-row-main">
            <b>{{ university.name }}</b>
            <span>{{ university.description }}</span>
          </div>
          <div class="list-row-meta">
            <span class="tag">{{ university.type }}</span>
            <span class="muted">{{ university.city }} · {{ university.programs.length }} программ</span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>