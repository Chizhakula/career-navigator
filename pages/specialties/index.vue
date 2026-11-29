<script setup>
const { data: specialties } = await useFetch('/api/specialties')

const search = ref('')
const activeCategory = ref('all')

const categoryOptions = [
  { value: 'all', label: 'Все' },
  { value: 'it', label: 'Информационные технологии' },
  { value: 'engineering', label: 'Инженерия и строительство' },
  { value: 'economics', label: 'Экономика и менеджмент' },
  { value: 'medicine', label: 'Медицина' },
  { value: 'design', label: 'Дизайн и творчество' },
  { value: 'humanities', label: 'Гуманитарные науки' }
]

const categoryLabel = (value) => categoryOptions.find((c) => c.value === value)?.label || value

const filtered = computed(() => {
  const query = search.value.trim().toLowerCase()
  return (specialties.value || []).filter((s) => {
    const matchesCategory = activeCategory.value === 'all' || s.category === activeCategory.value
    const matchesQuery =
      !query ||
      s.title.toLowerCase().includes(query) ||
      s.code.includes(query) ||
      s.description.toLowerCase().includes(query)
    return matchesCategory && matchesQuery
  })
})
</script>

<template>
  <section class="section">
    <div class="container">
      <h1 class="page-title">Специальности</h1>
      <p class="page-lead">
        Каталог направлений подготовки: код специальности, востребованность, экзамены ЕГЭ
        и сформированные компетенции.
      </p>

      <div class="toolbar">
        <input
          v-model="search"
          type="search"
          class="input"
          placeholder="Поиск по названию или коду…"
          aria-label="Поиск специальности"
        />
        <div class="chips">
          <button
            v-for="cat in categoryOptions"
            :key="cat.value"
            class="chip"
            :class="{ active: activeCategory === cat.value }"
            @click="activeCategory = cat.value"
          >
            {{ cat.label }}
          </button>
        </div>
      </div>

      <p v-if="filtered.length === 0" class="empty-state">
        По вашему запросу ничего не найдено. Попробуйте изменить условия поиска.
      </p>

      <div class="cards-grid">
        <NuxtLink
          v-for="spec in filtered"
          :key="spec.id"
          :to="`/specialties/${spec.id}`"
          class="card card-link"
        >
          <div class="card-top">
            <span class="badge badge-category">{{ spec.code }}</span>
            <span class="badge badge-demand" :class="{ high: spec.demand === 'высокая' }">
              востребованность: {{ spec.demand }}
            </span>
          </div>
          <h3 class="card-title">{{ spec.title }}</h3>
          <p class="card-text">{{ spec.description }}</p>
          <div class="card-tags">
            <span class="tag">{{ categoryLabel(spec.category) }}</span>
          </div>
          <div class="card-foot">
            <span>зарплата от {{ spec.salaryFrom.toLocaleString('ru-RU') }} ₽</span>
            <span class="card-more">Подробнее →</span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>