import dayjs from 'dayjs'
import { describe, expect, it } from 'vitest'
import { dateOfBirthAtLeast18Schema, isoDateSchema } from './dates'

describe('iSO (YYYY-MM-DD) parsing', () => {
  it('given an a valid date, successfully parse', () => {
    const date = '2000-03-02'
    expect(isoDateSchema.parse(date)).toBe(date)
  })

  it('given an invalid date, throw an invalid format zod error', () => {
    const date = '2000-03-02T00:00:00.000Z'
    const result = isoDateSchema.safeParse(date)

    expect(result.success).toBe(false)
    if (result.success)
      return

    const errors = result.error.issues
    expect(errors).toHaveLength(1)

    const { code, message } = errors[0]
    expect(code).toBe('invalid_format')
    expect(message).toBe(`expected YYYY-MM-DD format, received ${date}`)
  })

  describe('extended check for age being 18+', () => {
    it('given a date 18 years ago, sucessfully parse', () => {
      const date18YearsAgo = dayjs().startOf('day').subtract(18, 'year').format('YYYY-MM-DD')
      expect(dateOfBirthAtLeast18Schema.parse(date18YearsAgo)).toBe(date18YearsAgo)
    })

    it('given a date 16 years ago, throw a zod too_small error', () => {
      const date18YearsAgo = dayjs().startOf('day').subtract(17, 'year').format('YYYY-MM-DD')
      const result = dateOfBirthAtLeast18Schema.safeParse(date18YearsAgo)

      expect(result.success).toBe(false)
      if (result.success)
        return

      const errors = result.error.issues
      expect(errors).toHaveLength(1)

      const { code, message } = errors[0]
      expect(code).toBe('too_small')
      expect(message).toBe(`expected age to be 18+, received 17`)
    })
  })
})
