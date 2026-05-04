import http from 'node:http'

const port = Number(process.env.PORT ?? 4000)

const server = http.createServer((request, response) => {
  if (request.url === '/health') {
    response.writeHead(200, { 'Content-Type': 'application/json' })
    response.end(
      JSON.stringify({
        status: 'ok',
        framework: 'Node.js',
        message: 'CRM server scaffold is running.',
      }),
    )
    return
  }

  response.writeHead(200, { 'Content-Type': 'application/json' })
  response.end(
    JSON.stringify({
      message: 'Node.js server scaffold for CRM Portal.',
      routes: ['/health'],
    }),
  )
})

server.listen(port, () => {
  console.log(`Node.js server running on http://localhost:${port}`)
})
