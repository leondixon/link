import { OpenAPIHandler } from '@orpc/openapi/node'
import { CORSPlugin } from '@orpc/server/plugins'

const openAPIHandler = new OpenAPIHandler(router, {
  plugins: [new CORSPlugin()],
})

export default defineEventHandler(async (event) => {
  const { matched } = await openAPIHandler.handle(
    event.node.req,
    event.node.res,
    {
      prefix: '/api',
      context: {}, // Provide initial context if needed
    },
  )

  if (matched) {
    return
  }

  setResponseStatus(event, 404, 'Not Found')
  return 'Not found'
})
