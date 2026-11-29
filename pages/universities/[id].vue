<script setup>
const route = useRoute()
const { data: university, error } = await useFetch(`/api/universities/${route.params.id}`)
const { data: specialties } = await useFetch('/api/specialties')

const specialtyTitle = (id) =>
  specialties.value?.find((s) => s.id === id)?.title || 'Направление подготовки'
</script>

<template>
  <section class="section">
    <div class="container" v-if="university">
      <nav class="breadcrumb">
        <NuxtLink to="/universities">Вузы</NuxtLink>
        <span>/</span>
        <span>{{ university.name }}</span>
      </nav>

      <h1 class="page-title">{{ university.name }}</h1>
      <p class="page-lead">
        {{ university.city }} · {{ university.type }}. {{ university.description }}
      </p>

      <h2 class="block-title">Образовательные программы</h2>
      <div class="program-list">
        <article v-for="program in university.programs" :key="program.id" class="program-card">
          <div class="program-head">
            <h3>{{ program.title }}</h3>
            <span class="badge badge-category">{{ specialtyTitle(program.specialtyId) }}</span>
          </div>
          <div class="program-meta">
            <span>срок обучения: {{ program.years }} {{ program.years === 6 ? 'лет' : 'года' }}</span>
            <span>бюджетных мест: {{ program.budgetPlaces }}</span>
          </div>
          <div class="program-block">
            <span class="program-label">Вступительные экзамены (ЕГЭ)</span>
            <div class="tag-list">
              <span v-for="subject in program.ege" :key="subject" class="tag">{{ subject }}</span>
            </div>
          </div>
          <div class="program-block">
            <span class="program-label">Формируемые компетенции</span>
            <div class="tag-list">
              <span v-for="c in program.competences" :key="c" class="tag tag-outline">{{ c }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>

    <div class="container" v-else>
      <p class="empty-state">{{ error ? 'Вуз не найден.' : 'Загрузка…' }}</p>
      <NuxtLink to="/universities" class="btn btn-outline">К списку вузов</NuxtLink>
    </div>
  </section>
</template>