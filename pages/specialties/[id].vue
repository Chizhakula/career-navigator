<script setup>
const route = useRoute()
const { data: specialty, error } = await useFetch(`/api/specialties/${route.params.id}`)
const { data: universities } = await useFetch('/api/universities')
const { data: vacanciesData } = await useFetch('/api/vacancies')

const categoryLabels = {
  it: 'Информационные технологии',
  engineering: 'Инженерия и строительство',
  economics: 'Экономика и менеджмент',
  medicine: 'Медицина',
  design: 'Дизайн и творчество',
  humanities: 'Гуманитарные науки и психология'
}

const relatedUniversities = computed(() =>
  (universities.value || []).filter((u) => specialty.value?.universityIds.includes(u.id))
)

const relatedVacancies = computed(() =>
  (vacanciesData.value?.vacancies || []).filter((v) => v.specialtyId === specialty.value?.id)
)

const saved = ref(false)

onMounted(() => {
  const favorites = JSON.parse(localStorage.getItem('cn_favorites') || '[]')
  saved.value = favorites.includes(Number(route.params.id))
})

function toggleSave() {
  const id = Number(route.params.id)
  let favorites = JSON.parse(localStorage.getItem('cn_favorites') || '[]')
  if (favorites.includes(id)) {
    favorites = favorites.filter((f) => f !== id)
    saved.value = false
  } else {
    favorites.push(id)
    saved.value = true
  }
  localStorage.setItem('cn_favorites', JSON.stringify(favorites))
}
</script>

<template>
  <section class="section">
    <div class="container" v-if="specialty">
      <nav class="breadcrumb">
        <NuxtLink to="/specialties">Специальности</NuxtLink>
        <span>/</span>
        <span>{{ specialty.title }}</span>
      </nav>

      <div class="detail-head">
        <div>
          <h1 class="page-title">{{ specialty.title }}</h1>
          <p class="page-lead">
            Код {{ specialty.code }} · {{ categoryLabels[specialty.category] }} ·
            востребованность: {{ specialty.demand }}
          </p>
        </div>
        <button class="btn btn-outline" @click="toggleSave">
          {{ saved ? 'Убрать из кабинета' : 'Сохранить в кабинет' }}
        </button>
      </div>

      <div class="detail-grid">
        <article class="detail-block">
          <h2 class="block-title">О направлении</h2>
          <p>{{ specialty.description }}</p>
          <p>
            Средняя зарплата начинающего специалиста — от
            {{ specialty.salaryFrom.toLocaleString('ru-RU') }} ₽ в месяц.
          </p>
        </article>

        <article class="detail-block">
          <h2 class="block-title">Вступительные экзамены (ЕГЭ)</h2>
          <ul class="check-list">
            <li v-for="subject in specialty.ege" :key="subject">{{ subject }}</li>
          </ul>
        </article>

        <article class="detail-block">
          <h2 class="block-title">Формируемые компетенции</h2>
          <div class="tag-list">
            <span v-for="skill in specialty.skills" :key="skill" class="tag">{{ skill }}</span>
          </div>
        </article>

        <article class="detail-block" v-if="relatedVacancies.length">
          <h2 class="block-title">Требования работодателей</h2>
          <div v-for="vacancy in relatedVacancies" :key="vacancy.id" class="mini-vacancy">
            <div class="mini-vacancy-head">
              <b>{{ vacancy.title }}</b>
              <span>{{ vacancy.employer }} · от {{ vacancy.salaryFrom.toLocaleString('ru-RU') }} ₽</span>
            </div>
            <p class="muted">Требуемое образование: {{ vacancy.education }}</p>
            <div class="tag-list">
              <span v-for="c in vacancy.competences" :key="c" class="tag tag-outline">{{ c }}</span>
            </div>
          </div>
        </article>
      </div>

      <article class="detail-block" v-if="relatedUniversities.length">
        <h2 class="block-title">Где обучают</h2>
        <div class="list-rows">
          <NuxtLink
            v-for="university in relatedUniversities"
            :key="university.id"
            :to="`/universities/${university.id}`"
            class="list-row"
          >
            <b>{{ university.name }}</b>
            <span>{{ university.city }} · {{ university.type }} · {{ university.programs.length }} программ</span>
          </NuxtLink>
        </div>
      </article>
    </div>

    <div class="container" v-else>
      <p class="empty-state">{{ error ? 'Специальность не найдена.' : 'Загрузка…' }}</p>
      <NuxtLink to="/specialties" class="btn btn-outline">К списку специальностей</NuxtLink>
    </div>
  </section>
</template>