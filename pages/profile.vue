<script setup>
const { data: specialties } = await useFetch('/api/specialties')

const favorites = ref([])
const testResult = ref(null)
const ready = ref(false)

onMounted(() => {
  favorites.value = JSON.parse(localStorage.getItem('cn_favorites') || '[]')
  testResult.value = JSON.parse(localStorage.getItem('cn_test_result') || 'null')
  ready.value = true
})

const favoriteSpecialties = computed(() =>
  (specialties.value || []).filter((s) => favorites.value.includes(s.id))
)

function removeFavorite(id) {
  favorites.value = favorites.value.filter((f) => f !== id)
  localStorage.setItem('cn_favorites', JSON.stringify(favorites.value))
}

function clearTestResult() {
  testResult.value = null
  localStorage.removeItem('cn_test_result')
}
</script>

<template>
  <section class="section">
    <div class="container container-narrow">
      <h1 class="page-title">Личный кабинет</h1>
      <p class="page-lead">
        Сохранённые направления подготовки и результаты профориентационного тестирования
        хранятся локально в браузере (демонстрационный режим без серверной авторизации).
      </p>

      <ClientOnly>
        <div v-if="ready">
          <article class="detail-block">
            <h2 class="block-title">Сохранённые специальности</h2>
            <div v-if="favoriteSpecialties.length" class="list-rows">
              <div v-for="spec in favoriteSpecialties" :key="spec.id" class="list-row list-row-static">
                <NuxtLink :to="`/specialties/${spec.id}`" class="list-row-main">
                  <b>{{ spec.title }}</b>
                  <span>{{ spec.code }} · {{ spec.demand }} востребованность</span>
                </NuxtLink>
                <button class="btn btn-small btn-outline" @click="removeFavorite(spec.id)">
                  Убрать
                </button>
              </div>
            </div>
            <p v-else class="muted">
              Пока пусто. Откройте карточку специальности и нажмите «Сохранить в кабинет».
            </p>
          </article>

          <article class="detail-block">
            <h2 class="block-title">Результат профориентационного теста</h2>
            <template v-if="testResult">
              <p class="muted">
                Дата прохождения: {{ new Date(testResult.date).toLocaleDateString('ru-RU') }}
              </p>
              <div class="result-list">
                <div v-for="item in testResult.top" :key="item.id" class="result-card">
                  <div class="result-match">{{ item.match }}%</div>
                  <div class="result-body">
                    <span class="tag">{{ item.categoryLabel }}</span>
                    <h3>{{ item.title }} <span class="muted">({{ item.code }})</span></h3>
                    <NuxtLink :to="`/specialties/${item.id}`" class="link-more">Подробнее →</NuxtLink>
                  </div>
                </div>
              </div>
              <button class="btn btn-small btn-outline" @click="clearTestResult">Удалить результат</button>
            </template>
            <p v-else class="muted">Тест ещё не пройден.</p>
          </article>

          <div class="result-actions">
            <NuxtLink to="/test" class="btn btn-primary">Пройти тест</NuxtLink>
            <NuxtLink to="/specialties" class="btn btn-outline">К специальностям</NuxtLink>
          </div>
        </div>
        <template #fallback><p class="empty-state">Загрузка…</p></template>
      </ClientOnly>
    </div>
  </section>
</template>