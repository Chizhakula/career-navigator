import { computeRecommendation } from '../utils/data'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const answers: string[] = Array.isArray(body?.answers) ? body.answers : []

  if (answers.length === 0) {
    throw createError({ statusCode: 400, statusMessage: 'Не переданы ответы теста' })
  }

  return computeRecommendation(answers)
})
