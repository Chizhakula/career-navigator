import { universities } from '../../utils/data'

export default defineEventHandler((event) => {
  const id = Number(getRouterParam(event, 'id'))
  const university = universities.find((u) => u.id === id)
  if (!university) {
    throw createError({ statusCode: 404, statusMessage: 'Вуз не найден' })
  }
  return university
})
