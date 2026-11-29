import { employers, vacancies } from '../utils/data'

export default defineEventHandler(() => {
  return {
    employers,
    vacancies
  }
})
