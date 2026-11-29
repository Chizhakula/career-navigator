<script setup>
const { data: questions } = await useFetch('/api/test')

const step = ref(0)
const answers = ref([])
const selected = ref('')
const loading = ref(false)
const result = ref(null)
const errorMessage = ref('')

const current = computed(() => questions.value?.[step.value])
const progress = computed(() =>
  questions.value?.length ? Math.round((step.value / questions.value.length) * 100) : 0
)

function next() {
  if (!selected.value) return
  answers.value.push(selected.value)
  selected.value = ''
  if (step.value < questions.value.length - 1) {
    step.value += 1
  } else {
    finish()
  }
}

async function finish() {
  loading.value = true
  errorMessage.value = ''
  try {
    const response = await $fetch('/api/recommendations', {
      method: 'POST',
      body: { answers: answers.value }
    })
    result.value = response
    localStorage.setItem('cn_test_result', JSON.stringify({
      date: new Date().toISOString(),
      top: response.top
    }))
  } catch {
    errorMessage.value = 'Не удалось получить рекомендации. Попробуйте ещё раз.'
  } finally {
    loading.value = false
  }
}

function restart() {
  step.value = 0
  answers.value = []
  selected.value = ''
  result.value = null
}
</script>

<template>
  <section class="section">
    <div class="container container-narrow">
      <h1 class="page-title">Профориентационный тест</h1>
      <p class="page-lead">
        Ответьте на {{ questions?.length || 8 }} вопросов — сервис определит ваши склонности
        и предложит направления подготовки с индивидуальными рекомендациями.
      </p>

      <div v-if="result" class="result-panel">
        <h2 class="block-title">Ваши рекомендации</h2>
        <div class="result-list">
          <div v-for="item in result.top" :key="item.id" class="result-card">
            <div class="result-match">{{ item.match }}%</div>
            <div class="result-body">
              <span class="tag">{{ item.categoryLabel }}</span>
              <h3>{{ item.title }} <span class="muted">({{ item.code }})</span></h3>
              <p>{{ item.reason }}</p>
              <NuxtLink :to="`/specialties/${item.id}`" class="link-more">
                Смотреть направление и вузы →
              </NuxtLink>
            </div>
          </div>
        </div>
        <div class="result-actions">
          <button class="btn btn-outline" @click="restart">Пройти заново</button>
          <NuxtLink to="/profile" class="btn btn-primary">В личный кабинет</NuxtLink>
        </div>
      </div>

      <div v-else-if="current" class="quiz-card">
        <div class="quiz-progress">
          <div class="quiz-progress-bar" :style="{ width: progress + '%' }" />
        </div>
        <p class="quiz-step">Вопрос {{ step + 1 }} из {{ questions.length }}</p>
        <h2 class="quiz-question">{{ current.text }}</h2>
        <div class="quiz-options">
          <label
            v-for="option in current.options"
            :key="option.id"
            class="quiz-option"
            :class="{ active: selected === option.id }"
          >
            <input type="radio" name="quiz" :value="option.id" v-model="selected" />
            <span>{{ option.text }}</span>
          </label>
        </div>
        <div class="quiz-actions">
          <button class="btn btn-primary" :disabled="!selected || loading" @click="next">
            {{ step === questions.length - 1 ? 'Получить рекомендации' : 'Далее' }}
          </button>
        </div>
        <p v-if="errorMessage" class="form-error">{{ errorMessage }}</p>
      </div>

      <p v-else class="empty-state">Загрузка вопросов…</p>
    </div>
  </section>
</template>