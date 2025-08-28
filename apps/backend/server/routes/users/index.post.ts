import bcrypt from "bcryptjs";
import { dateOfBirthAtLeast18Schema } from "server/schemas/users";
import z from "zod";



const userSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.email(),
  password: z.string(),
  dateOfBirth: dateOfBirthAtLeast18Schema,
})

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  console.log(body)
  const { firstName, lastName, dateOfBirth, email, password } = userSchema.parse(body)
  const salt = await bcrypt.genSalt()
  const passwordHash = await bcrypt.hash(password, salt)
  const user: typeof usersTable.$inferInsert = {
    firstName,
    lastName,
    dateOfBirth: dateOfBirth,
    email,
    passwordHash: passwordHash,
    salt: salt,
    role: 'member'
  }

  await db.insert(usersTable).values(user);
  console.log('New user created!')

  const users = await db.select().from(usersTable);
  console.log('Getting all users from the database: ', users)

  return users
});
