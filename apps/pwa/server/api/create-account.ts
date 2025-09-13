import { linkORPCClient } from '@link/backend'
import { userSchema } from '@link/schemas'

export default eventHandler(async (event) => {
  const body = userSchema.parse(await readBody(event))
  await linkORPCClient.user.signUp(body)
})
