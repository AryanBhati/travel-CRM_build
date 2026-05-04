import http from 'node:http'

const portalKey = process.env.PORTAL_KEY ?? 'portal'
const portalName = process.env.PORTAL_NAME ?? 'CRM Portal'
const sectionTokens = String(process.env.PORTAL_SECTIONS ?? '')
  .split(',')
  .map((section) => section.trim())
  .filter(Boolean)
const port = Number(process.env.PORT ?? 4100)

const server = http.createServer((request, response) => {
  if (request.url === '/health') {
    response.writeHead(200, { 'Content-Type': 'application/json' })
    response.end(
      JSON.stringify({
        status: 'ok',
        portal: {
          key: portalKey,
          name: portalName,
          sections: sectionTokens,
        },
        runtime: 'node-http',
      }),
    )
    return
  }

  response.writeHead(200, { 'Content-Type': 'application/json' })
  response.end(
    JSON.stringify({
      message: `${portalName} server is running.`,
      portalKey,
      sections: sectionTokens,
      routes: ['/health'],
    }),
  )
})

server.listen(port, () => {
  console.log(`${portalName} server running on http://localhost:${port}`)
})
