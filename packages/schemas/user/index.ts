
import z from 'zod'
import { dateOfBirthAtLeast18Schema } from '../utils/dates'

export const userSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.email(),
  password: z.string(),
  dateOfBirth: dateOfBirthAtLeast18Schema,
})