import { testQuestions } from '../utils/data'

export default defineEventHandler(() => {
  // Клиенту передаются только формулировки вопросов и вариантов,
  // без серверных весов алгоритма.
  return testQuestions
})
