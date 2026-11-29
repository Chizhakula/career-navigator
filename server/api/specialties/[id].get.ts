import { specialties } from '../../utils/data'

export default defineEventHandler((event) => {
  const id = Number(getRouterParam(event, 'id'))
  const specialty = specialties.find((s) => s.id === id)
  if (!specialty) {
    throw createError({ statusCode: 404, statusMessage: 'Специальность не найдена' })
  }
  return specialty
})
