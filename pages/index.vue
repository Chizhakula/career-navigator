<script setup>
const { data: specialties } = await useFetch('/api/specialties')
const { data: universities } = await useFetch('/api/universities')
const { data: vacanciesData } = await useFetch('/api/vacancies')

const popular = computed(() => (specialties.value || []).filter((s) => s.demand === 'высокая').slice(0, 4))

const stats = computed(() => [
  { value: (specialties.value || []).length, label: 'направлений подготовки' },
  { value: (universities.value || []).length, label: 'вузов и колледжей' },
  { value: (vacanciesData.value?.vacancies || []).length, label: 'вакансий работодателей' },
  { value: 8, label: 'вопросов профориентационного теста' }
])
</script>

<template>
  <section class="hero">
    <div class="container hero-inner">
      <div class="hero-content">
        <p class="hero-eyebrow">Абитуриентам · Вузам · Работодателям</p>
        <h1 class="hero-title">
          Выбери образовательную траекторию — от абитуриента до востребованного специалиста
        </h1>
        <p class="hero-lead">
          «Карьерный навигатор» объединяет востребованные специальности, программы вузов,
          требования работодателей и профориентационное тестирование в едином сервисе.
        </p>
        <div class="hero-actions">
          <NuxtLink to="/test" class="btn btn-light">Пройти профориентационный тест</NuxtLink>
          <NuxtLink to="/specialties" class="btn btn-outline-light">Смотреть специальности</NuxtLink>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="stats-grid">
        <div v-for="stat in stats" :key="stat.label" class="stat-card">
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <h2 class="section-title">Как это работает</h2>
      <div class="steps-grid">
        <div class="step-card">
          <div class="step-num">1</div>
          <h3>Пройдите тест</h3>
          <p>Определите свои склонности, интересы и профессиональные навыки за 5 минут.</p>
        </div>
        <div class="step-card">
          <div class="step-num">2</div>
          <h3>Изучите траектории</h3>
          <p>Сопоставьте рекомендованные направления с программами вузов и экзаменами ЕГЭ.</p>
        </div>
        <div class="step-card">
          <div class="step-num">3</div>
          <h3>Планируйте карьеру</h3>
          <p>Узнайте требования работодателей к образованию и компетенциям ещё до поступления.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title">Востребованные направления</h2>
        <NuxtLink to="/specialties" class="link-more">Все специальности →</NuxtLink>
      </div>
      <div class="cards-grid">
        <NuxtLink
          v-for="spec in popular"
          :key="spec.id"
          :to="`/specialties/${spec.id}`"
          class="card card-link"
        >
          <div class="card-top">
            <span class="badge badge-category">{{ spec.code }}</span>
            <span class="badge badge-demand">востребованность: {{ spec.demand }}</span>
          </div>
          <h3 class="card-title">{{ spec.title }}</h3>
          <p class="card-text">{{ spec.description }}</p>
          <div class="card-foot">
            <span>зарплата от {{ spec.salaryFrom.toLocaleString('ru-RU') }} ₽</span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <h2 class="section-title">Кому будет полезен сервис</h2>
      <div class="audience-grid">
        <div class="audience-card">
          <h3>Абитуриентам</h3>
          <p>Поиск востребованных специальностей, просмотр вузов и требований к поступлению, планирование образовательной и карьерной траектории.</p>
        </div>
        <div class="audience-card">
          <h3>Вузам</h3>
          <p>Публикация образовательных программ: направления подготовки, перечень вступительных экзаменов и формируемые компетенции выпускников.</p>
        </div>
        <div class="audience-card">
          <h3>Работодателям</h3>
          <p>Размещение требований к трудоустройству — необходимое образование, компетенции и профили выпускников для подбора кадров.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section cta-band">
    <div class="container cta-inner">
      <h2>Не знаете, куда поступать?</h2>
      <p>Пройдите онлайн-тестирование и получите индивидуальные рекомендации по выбору направления обучения.</p>
      <NuxtLink to="/test" class="btn btn-light">Начать тест</NuxtLink>
    </div>
  </section>
</template>