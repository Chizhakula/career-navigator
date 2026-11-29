<script setup>
const { data: vacanciesData } = await useFetch('/api/vacancies')
const { data: specialties } = await useFetch('/api/specialties')

const search = ref('')

const vacancies = computed(() => vacanciesData.value?.vacancies || [])
const employers = computed(() => vacanciesData.value?.employers || [])

const filtered = computed(() => {
  const query = search.value.trim().toLowerCase()
  if (!query) return vacancies.value
  return vacancies.value.filter(
    (v) =>
      v.title.toLowerCase().includes(query) ||
      v.employer.toLowerCase().includes(query) ||
      v.sphere.toLowerCase().includes(query) ||
      v.competences.some((c) => c.toLowerCase().includes(query))
  )
})

const specialtyLink = (id) => `/specialties/${id}`
</script>

<template>
  <section class="section">
    <div class="container">
      <h1 class="page-title">Работодатели и вакансии</h1>
      <p class="page-lead">
        Требования к трудоустройству: необходимое образование, экзамены ЕГЭ для поступления
        на соответствующее направление и компетенции, которые ожидает работодатель.
      </p>

      <div class="toolbar">
        <input
          v-model="search"
          type="search"
          class="input"
          placeholder="Поиск по должности, компании или навыку…"
          aria-label="Поиск вакансии"
        />
      </div>

      <div class="employer-strip">
        <div v-for="employer in employers" :key="employer.id" class="employer-chip">
          <b>{{ employer.name }}</b>
          <span>{{ employer.sphere }}</span>
        </div>
      </div>

      <p v-if="filtered.length === 0" class="empty-state">По вашему запросу ничего не найдено.</p>

      <div class="vacancy-list">
        <article v-for="vacancy in filtered" :key="vacancy.id" class="vacancy-card">
          <div class="vacancy-head">
            <h3>{{ vacancy.title }}</h3>
            <span class="vacancy-salary">от {{ vacancy.salaryFrom.toLocaleString('ru-RU') }} ₽</span>
          </div>
          <p class="muted">{{ vacancy.employer }} · {{ vacancy.sphere }}</p>
          <p><b>Требуемое образование:</b> {{ vacancy.education }}</p>
          <div class="program-block">
            <span class="program-label">Профильные экзамены (ЕГЭ)</span>
            <div class="tag-list">
              <span v-for="subject in vacancy.ege" :key="subject" class="tag">{{ subject }}</span>
            </div>
          </div>
          <div class="program-block">
            <span class="program-label">Ожидаемые компетенции</span>
            <div class="tag-list">
              <span v-for="c in vacancy.competences" :key="c" class="tag tag-outline">{{ c }}</span>
            </div>
          </div>
          <NuxtLink :to="specialtyLink(vacancy.specialtyId)" class="link-more">
            Образовательная траектория по направлению →
          </NuxtLink>
        </article>
      </div>
    </div>
  </section>
</template>