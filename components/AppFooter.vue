<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-col">
        <div class="footer-brand">Карьерный навигатор</div>
        <p class="footer-text">
          Платформа, объединяющая абитуриентов, вузы и работодателей
          для выбора образовательной траектории и трудоустройства.
        </p>
      </div>
      <div class="footer-col">
        <div class="footer-title">Разделы</div>
        <NuxtLink class="footer-link" to="/specialties">Специальности</NuxtLink>
        <NuxtLink class="footer-link" to="/universities">Вузы</NuxtLink>
        <NuxtLink class="footer-link" to="/vacancies">Работодатели</NuxtLink>
        <NuxtLink class="footer-link" to="/test">Профориентационный тест</NuxtLink>
      </div>
      <div class="footer-col">
        <div class="footer-title">Категории пользователей</div>
        <div class="footer-text">Абитуриенты — выбор траектории и тестирование</div>
        <div class="footer-text">Вузы — публикация образовательных программ</div>
        <div class="footer-text">Работодатели — требования к соискателям</div>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>Учебный проект. Данные каталогов демонстрационные.</span>
    </div>
  </footer>
</template>
