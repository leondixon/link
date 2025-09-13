import type { RouterClient } from '@orpc/server'
import type { router } from './server/router'
import { createORPCClient } from '@orpc/client'
import { RPCLink } from '@orpc/client/fetch'

export const link = new RPCLink({
  url: 'http://127.0.0.1:4000',
  headers: { Authorization: 'Bearer token' },
})

export const linkORPCClient: RouterClient<typeof router> = createORPCClient(link)
export const potato = { test: 'poop', doop: 'tto' }
