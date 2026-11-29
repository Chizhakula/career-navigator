export default defineNuxtConfig({
  compatibilityDate: '2026-11-29',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'Карьерный навигатор',
      meta: [
        { name: 'description', content: 'Платформа для выбора образовательной и карьерной траектории: специальности, вузы, требования работодателей и профориентационный тест.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ]
    }
  }
})
