import { os } from '@orpc/server'
import bcrypt from 'bcryptjs'

export default os
  .input(userSchema)
  .route({ method: 'POST', path: '/user/sign-up' })
  // .handler(async ({ input, context }) => {
  .handler(async ({ input }) => {
    const { dateOfBirth, email, firstName, lastName, password } = input
    const salt = await bcrypt.genSalt()
    const passwordHash = await bcrypt.hash(password, salt)
    const user: typeof usersTable.$inferInsert = {
      firstName,
      lastName,
      dateOfBirth,
      email,
      passwordHash,
      salt,
      role: 'user',
    }

    await db.insert(usersTable).values(user)

    return { message: 'user sucessfully added' }
  })
