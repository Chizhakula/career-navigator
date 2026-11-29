// Демонстрационное хранилище данных «Карьерный навигатор».
// В промышленной эксплуатации заменяется на PostgreSQL / MySQL
// через слой доступа к данным (см. ТЗ, п. 3.1).

export interface Specialty {
  id: number
  code: string
  title: string
  category: string
  demand: 'высокая' | 'средняя'
  salaryFrom: number
  description: string
  ege: string[]
  skills: string[]
  universityIds: number[]
}

export interface Program {
  id: number
  title: string
  specialtyId: number
  ege: string[]
  budgetPlaces: number
  years: number
  competences: string[]
}

export interface University {
  id: number
  name: string
  city: string
  type: 'университет' | 'колледж'
  description: string
  programs: Program[]
}

export interface Vacancy {
  id: number
  title: string
  employer: string
  sphere: string
  salaryFrom: number
  education: string
  ege: string[]
  competences: string[]
  specialtyId: number
}

export interface TestOption {
  id: string
  text: string
}

export interface TestQuestion {
  id: number
  text: string
  options: TestOption[]
}

export const categories: Record<string, string> = {
  it: 'Информационные технологии',
  engineering: 'Инженерия и строительство',
  economics: 'Экономика и менеджмент',
  medicine: 'Медицина',
  design: 'Дизайн и творчество',
  humanities: 'Гуманитарные науки и психология'
}

export const specialties: Specialty[] = [
  {
    id: 1,
    code: '09.02.07',
    title: 'Информационные системы и программирование',
    category: 'it',
    demand: 'высокая',
    salaryFrom: 60000,
    description: 'Разработка, внедрение и сопровождение информационных систем: веб-приложения, базы данных, серверная и клиентская часть программных продуктов.',
    ege: ['Математика (профиль)', 'Информатика и ИКТ', 'Русский язык'],
    skills: ['JavaScript / TypeScript', 'HTML и CSS', 'Базы данных и SQL', 'Git', 'Разработка API'],
    universityIds: [1, 2, 3, 5]
  },
  {
    id: 2,
    code: '09.03.03',
    title: 'Прикладная информатика',
    category: 'it',
    demand: 'высокая',
    salaryFrom: 70000,
    description: 'Применение информационных технологий для автоматизации бизнес-процессов: анализ данных, проектирование информационных систем, цифровая трансформация организаций.',
    ege: ['Математика (профиль)', 'Информатика и ИКТ', 'Русский язык'],
    skills: ['Анализ данных', 'Моделирование бизнес-процессов', 'Проектирование ИС', 'SQL'],
    universityIds: [1, 2, 3]
  },
  {
    id: 3,
    code: '38.03.02',
    title: 'Менеджмент',
    category: 'economics',
    demand: 'средняя',
    salaryFrom: 50000,
    description: 'Управление организациями, проектами и командами: планирование, организация работы подразделений, деловая коммуникация и стратегическое развитие.',
    ege: ['Математика (профиль)', 'Обществознание', 'Русский язык'],
    skills: ['Управление проектами', 'Деловая коммуникация', 'Стратегический анализ'],
    universityIds: [1, 2, 3]
  },
  {
    id: 4,
    code: '38.03.01',
    title: 'Экономика',
    category: 'economics',
    demand: 'средняя',
    salaryFrom: 55000,
    description: 'Анализ экономических процессов, финансовое планирование, учёт и контроль, экономическое обоснование решений организаций.',
    ege: ['Математика (профиль)', 'Обществознание', 'Русский язык'],
    skills: ['Финансовый анализ', 'Бухгалтерский учёт', 'Эконометрика'],
    universityIds: [1, 2, 3]
  },
  {
    id: 5,
    code: '08.03.01',
    title: 'Строительство',
    category: 'engineering',
    demand: 'высокая',
    salaryFrom: 65000,
    description: 'Проектирование и возведение зданий и сооружений, организация строительных процессов, сметное дело и инженерные изыскания.',
    ege: ['Математика (профиль)', 'Физика', 'Русский язык'],
    skills: ['Проектирование зданий', 'Сметное дело', 'Организация строительства'],
    universityIds: [1, 3]
  },
  {
    id: 6,
    code: '07.03.01',
    title: 'Архитектура',
    category: 'design',
    demand: 'средняя',
    salaryFrom: 60000,
    description: 'Архитектурное проектирование зданий и территорий, формирование гармоничной среды, работа с графическими моделями.',
    ege: ['Математика (профиль)', 'Рисунок (ДВИ)', 'Русский язык'],
    skills: ['Архитектурное проектирование', 'Графические редакторы', 'История архитектуры'],
    universityIds: [2, 3]
  },
  {
    id: 7,
    code: '31.05.01',
    title: 'Лечебное дело',
    category: 'medicine',
    demand: 'высокая',
    salaryFrom: 70000,
    description: 'Диагностика, лечение и профилактика заболеваний, ведение медицинской документации, работа с пациентами.',
    ege: ['Химия', 'Биология', 'Русский язык'],
    skills: ['Диагностика', 'Пациентоориентированность', 'Медицинская документация'],
    universityIds: [4]
  },
  {
    id: 8,
    code: '54.03.02',
    title: 'Дизайн',
    category: 'design',
    demand: 'средняя',
    salaryFrom: 55000,
    description: 'Графический и цифровой дизайн: айдентика, интерфейсы, полиграфия, композиция и работа с визуальными образами.',
    ege: ['Литература', 'Рисунок (ДВИ)', 'Русский язык'],
    skills: ['Композиция', 'Figma', 'Типографика'],
    universityIds: [2, 5]
  },
  {
    id: 9,
    code: '37.03.01',
    title: 'Психология',
    category: 'humanities',
    demand: 'средняя',
    salaryFrom: 45000,
    description: 'Изучение поведения и психических процессов человека, консультирование, психодиагностика и работа с группами.',
    ege: ['Биология', 'Обществознание', 'Русский язык'],
    skills: ['Консультирование', 'Психодиагностика', 'Коммуникативные навыки'],
    universityIds: [1, 2]
  }
]

export const universities: University[] = [
  {
    id: 1,
    name: 'Дальневосточный федеральный университет',
    city: 'Владивосток',
    type: 'университет',
    description: 'Крупнейший вуз Дальнего Востока: инженерные, естественнонаучные, экономические и гуманитарные направления подготовки.',
    programs: [
      {
        id: 101,
        title: 'Прикладная информатика',
        specialtyId: 2,
        ege: ['Математика (профиль)', 'Информатика и ИКТ', 'Русский язык'],
        budgetPlaces: 25,
        years: 4,
        competences: ['Разработка информационных систем', 'Анализ данных', 'Управление ИТ-проектами']
      },
      {
        id: 102,
        title: 'Менеджмент',
        specialtyId: 3,
        ege: ['Математика (профиль)', 'Обществознание', 'Русский язык'],
        budgetPlaces: 30,
        years: 4,
        competences: ['Управление командой', 'Бизнес-планирование', 'Маркетинговый анализ']
      },
      {
        id: 103,
        title: 'Строительство',
        specialtyId: 5,
        ege: ['Математика (профиль)', 'Физика', 'Русский язык'],
        budgetPlaces: 20,
        years: 4,
        competences: ['Проектирование зданий', 'Технология строительных процессов']
      }
    ]
  },
  {
    id: 2,
    name: 'Владивостокский государственный университет',
    city: 'Владивосток',
    type: 'университет',
    description: 'Университет с сильными программами в области ИТ, экономики, дизайна и психологии.',
    programs: [
      {
        id: 201,
        title: 'Информационные системы и программирование (СПО)',
        specialtyId: 1,
        ege: ['Математика (профиль)', 'Информатика и ИКТ', 'Русский язык'],
        budgetPlaces: 40,
        years: 3,
        competences: ['Веб-разработка', 'Базы данных', 'Программирование на JavaScript']
      },
      {
        id: 202,
        title: 'Дизайн',
        specialtyId: 8,
        ege: ['Литература', 'Рисунок (ДВИ)', 'Русский язык'],
        budgetPlaces: 15,
        years: 4,
        competences: ['Графический дизайн', 'Цифровая графика']
      },
      {
        id: 203,
        title: 'Психология',
        specialtyId: 9,
        ege: ['Биология', 'Обществознание', 'Русский язык'],
        budgetPlaces: 20,
        years: 4,
        competences: ['Психодиагностика', 'Консультирование']
      }
    ]
  },
  {
    id: 3,
    name: 'Тихоокеанский государственный университет',
    city: 'Хабаровск',
    type: 'университет',
    description: 'Университет инженерно-технического и экономического профиля с программами по строительству и ИТ.',
    programs: [
      {
        id: 301,
        title: 'Информационные системы и программирование',
        specialtyId: 1,
        ege: ['Математика (профиль)', 'Информатика и ИКТ', 'Русский язык'],
        budgetPlaces: 30,
        years: 4,
        competences: ['Разработка ПО', 'Сетевые технологии']
      },
      {
        id: 302,
        title: 'Строительство',
        specialtyId: 5,
        ege: ['Математика (профиль)', 'Физика', 'Русский язык'],
        budgetPlaces: 25,
        years: 4,
        competences: ['Гражданское строительство', 'Инженерные конструкции']
      },
      {
        id: 303,
        title: 'Экономика',
        specialtyId: 4,
        ege: ['Математика (профиль)', 'Обществознание', 'Русский язык'],
        budgetPlaces: 25,
        years: 4,
        competences: ['Финансы', 'Экономический анализ']
      }
    ]
  },
  {
    id: 4,
    name: 'Дальневосточный государственный медицинский университет',
    city: 'Владивосток',
    type: 'университет',
    description: 'Ведущий медицинский вуз региона, готовящий врачей и специалистов здравоохранения.',
    programs: [
      {
        id: 401,
        title: 'Лечебное дело',
        specialtyId: 7,
        ege: ['Химия', 'Биология', 'Русский язык'],
        budgetPlaces: 60,
        years: 6,
        competences: ['Клиническая диагностика', 'Терапия', 'Первичная медицинская помощь']
      }
    ]
  },
  {
    id: 5,
    name: 'Приморский индустриальный колледж',
    city: 'Владивосток',
    type: 'колледж',
    description: 'Колледж среднего профессионального образования с востребованными ИТ- и дизайн-программами.',
    programs: [
      {
        id: 501,
        title: 'Информационные системы и программирование (СПО)',
        specialtyId: 1,
        ege: ['Математика', 'Информатика', 'Русский язык'],
        budgetPlaces: 50,
        years: 3,
        competences: ['Веб-разработка', 'Основы баз данных', 'Вёрстка интерфейсов']
      },
      {
        id: 502,
        title: 'Дизайн (по отраслям) (СПО)',
        specialtyId: 8,
        ege: ['Русский язык', 'Литература', 'Рисунок (ДВИ)'],
        budgetPlaces: 25,
        years: 3,
        competences: ['Графический дизайн', 'Компьютерная графика']
      }
    ]
  }
]

export const employers = [
  {
    id: 1,
    name: 'ВостокДев',
    sphere: 'ИТ-разработка',
    description: 'Интегратор программных решений для морской логистики и электронного документооборота.'
  },
  {
    id: 2,
    name: 'ПриморСтройГрупп',
    sphere: 'Строительство',
    description: 'Генеральный подрядчик жилого и коммерческого строительства в Приморском крае.'
  },
  {
    id: 3,
    name: 'МедиаГрад',
    sphere: 'Дизайн и медиа',
    description: 'Студия цифрового дизайна: айдентика, веб-интерфейсы, рекламные кампании.'
  },
  {
    id: 4,
    name: 'Дальневосточная клиника',
    sphere: 'Здравоохранение',
    description: 'Сеть многопрофильных медицинских центров во Владивостоке.'
  },
  {
    id: 5,
    name: 'Бизнес Альянс Приморье',
    sphere: 'Консалтинг',
    description: 'Консалтинговая компания: управленческий учёт, автоматизация бизнес-процессов.'
  }
]

export const vacancies: Vacancy[] = [
  {
    id: 1,
    title: 'Junior-разработчик (JavaScript)',
    employer: 'ВостокДев',
    sphere: 'ИТ-разработка',
    salaryFrom: 60000,
    education: 'СПО / высшее по направлению 09.02.07, 09.03.03',
    ege: ['Математика (профиль)', 'Информатика и ИКТ'],
    competences: ['JavaScript', 'Git', 'Базы данных SQL'],
    specialtyId: 1
  },
  {
    id: 2,
    title: 'Аналитик данных',
    employer: 'ВостокДев',
    sphere: 'ИТ-разработка',
    salaryFrom: 80000,
    education: 'Высшее по направлению 09.03.03',
    ege: ['Математика (профиль)', 'Информатика и ИКТ'],
    competences: ['SQL', 'Анализ данных', 'Визуализация отчётов'],
    specialtyId: 2
  },
  {
    id: 3,
    title: 'Инженер-проектировщик',
    employer: 'ПриморСтройГрупп',
    sphere: 'Строительство',
    salaryFrom: 70000,
    education: 'Высшее по направлению 08.03.01',
    ege: ['Математика (профиль)', 'Физика'],
    competences: ['Проектирование зданий', 'Сметное дело', 'AutoCAD'],
    specialtyId: 5
  },
  {
    id: 4,
    title: 'Графический дизайнер',
    employer: 'МедиаГрад',
    sphere: 'Дизайн и медиа',
    salaryFrom: 55000,
    education: 'СПО / высшее по направлению 54.03.02',
    ege: ['Литература', 'Рисунок (ДВИ)'],
    competences: ['Figma', 'Композиция', 'Типографика'],
    specialtyId: 8
  },
  {
    id: 5,
    title: 'Врач-стажёр (терапевт)',
    employer: 'Дальневосточная клиника',
    sphere: 'Здравоохранение',
    salaryFrom: 75000,
    education: 'Высшее по направлению 31.05.01',
    ege: ['Химия', 'Биология'],
    competences: ['Диагностика', 'Ведение документации'],
    specialtyId: 7
  },
  {
    id: 6,
    title: 'Менеджер проектов',
    employer: 'Бизнес Альянс Приморье',
    sphere: 'Консалтинг',
    salaryFrom: 60000,
    education: 'Высшее по направлению 38.03.02',
    ege: ['Математика (профиль)', 'Обществознание'],
    competences: ['Управление проектами', 'Деловая коммуникация'],
    specialtyId: 3
  }
]

// Веса ответов хранятся на сервере, чтобы клиент не мог подсмотреть
// алгоритм формирования рекомендаций (см. ТЗ, п. 5.2).
export const testQuestions: TestQuestion[] = [
  {
    id: 1,
    text: 'Чем вам интереснее всего заниматься?',
    options: [
      { id: 'q1a', text: 'Разбираться в устройстве программ и сайтов' },
      { id: 'q1b', text: 'Организовывать людей, процессы и события' },
      { id: 'q1c', text: 'Помогать людям чувствовать себя лучше' }
    ]
  },
  {
    id: 2,
    text: 'Какой школьный предмет вам нравится больше всего?',
    options: [
      { id: 'q2a', text: 'Информатика' },
      { id: 'q2b', text: 'Физика и черчение' },
      { id: 'q2c', text: 'Литература и обществознание' }
    ]
  },
  {
    id: 3,
    text: 'Какую задачу вы бы выбрали?',
    options: [
      { id: 'q3a', text: 'Спроектировать здание или механизм' },
      { id: 'q3b', text: 'Придумать логотип и оформление бренда' },
      { id: 'q3c', text: 'Посчитать бюджет и оценить риски проекта' }
    ]
  },
  {
    id: 4,
    text: 'Рабочая среда мечты — это…',
    options: [
      { id: 'q4a', text: 'Медицинский центр или социальное учреждение' },
      { id: 'q4b', text: 'Дизайн-студия или творческая мастерская' },
      { id: 'q4c', text: 'Офис IT-компании или технической лаборатории' }
    ]
  },
  {
    id: 5,
    text: 'Что вам ближе?',
    options: [
      { id: 'q5a', text: 'Разбираться в поведении и мотивах людей' },
      { id: 'q5b', text: 'Автоматизировать рутину с помощью кода' },
      { id: 'q5c', text: 'Вести переговоры и организовывать продажи' }
    ]
  },
  {
    id: 6,
    text: 'Свободный вечер вы бы провели…',
    options: [
      { id: 'q6a', text: 'Рисуя, конструируя или создавая что-то своими руками' },
      { id: 'q6b', text: 'Читая о бизнесе и успешных компаниях' },
      { id: 'q6c', text: 'Смотря научпоп о технологиях и инженерии' }
    ]
  },
  {
    id: 7,
    text: 'В команде вы обычно…',
    options: [
      { id: 'q7a', text: 'Генерируете идеи и визуальные образы' },
      { id: 'q7b', text: 'Структурируете задачи и следите за сроками' },
      { id: 'q7c', text: 'Анализируете данные и проверяете факты' }
    ]
  },
  {
    id: 8,
    text: 'Что для вас важнее всего в будущей профессии?',
    options: [
      { id: 'q8a', text: 'Стабильность и польза обществу' },
      { id: 'q8b', text: 'Высокий доход и карьерный рост' },
      { id: 'q8c', text: 'Творческая свобода и самовыражение' }
    ]
  }
]

const optionWeights: Record<string, Record<string, number>> = {
  q1a: { it: 3 },
  q1b: { economics: 2, humanities: 1 },
  q1c: { medicine: 2, humanities: 2 },
  q2a: { it: 3 },
  q2b: { engineering: 3 },
  q2c: { humanities: 2, economics: 1 },
  q3a: { engineering: 3 },
  q3b: { design: 3 },
  q3c: { economics: 3 },
  q4a: { medicine: 3 },
  q4b: { design: 3 },
  q4c: { it: 2, engineering: 1 },
  q5a: { humanities: 3, medicine: 1 },
  q5b: { it: 3 },
  q5c: { economics: 3 },
  q6a: { design: 2, engineering: 2 },
  q6b: { economics: 2 },
  q6c: { engineering: 2, it: 1 },
  q7a: { design: 3 },
  q7b: { economics: 2, engineering: 1 },
  q7c: { it: 2, humanities: 1 },
  q8a: { medicine: 2, humanities: 1 },
  q8b: { economics: 2, it: 2 },
  q8c: { design: 2, humanities: 1 }
}

const categorySpecialties: Record<string, number[]> = {
  it: [1, 2],
  engineering: [5, 6],
  economics: [3, 4],
  medicine: [7],
  design: [6, 8],
  humanities: [9, 3]
}

export function computeRecommendation(answers: string[]) {
  const scores: Record<string, number> = {}
  let maxPossible = 0
  for (const q of testQuestions) {
    for (const opt of q.options) {
      const w = optionWeights[opt.id]
      if (w) maxPossible = Math.max(maxPossible, ...Object.values(w))
    }
  }
  maxPossible = maxPossible * answers.length || 1

  for (const answerId of answers) {
    const weights = optionWeights[answerId]
    if (!weights) continue
    for (const [category, value] of Object.entries(weights)) {
      scores[category] = (scores[category] || 0) + value
    }
  }

  const rankedCategories = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([category, score]) => ({
      category,
      label: categories[category],
      score
    }))

  const seen = new Set<number>()
  const top = rankedCategories.flatMap(({ category, score }) => {
    return (categorySpecialties[category] || [])
      .map((id) => {
        const specialty = specialties.find((s) => s.id === id)!
        if (seen.has(id)) return null
        seen.add(id)
        return {
          id: specialty.id,
          code: specialty.code,
          title: specialty.title,
          category,
          categoryLabel: categories[category],
          match: Math.min(98, Math.round((score / maxPossible) * 100) + 40),
          reason: `По результатам теста вам ближе сфера «${categories[category]}»: выбранные ответы указывают на интерес к этой области.`
        }
      })
      .filter(Boolean)
  }).slice(0, 3)

  return { scores, categories: rankedCategories, top }
}