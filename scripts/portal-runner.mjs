import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { defaultPortal, getPortalConfig, listPortalKeys } from './portal-config.mjs'

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(scriptDir, '..')
const nodeCommand = process.execPath
const cleanEnv = Object.fromEntries(
  Object.entries(process.env).filter(([key]) => {
    const normalized = key.toLowerCase()
    return !normalized.startsWith('npm_') && normalized !== 'init_cwd'
  }),
)

const [, , mode = 'full', portalArg] = process.argv
const portalKey = portalArg ?? process.env.PORTAL ?? defaultPortal

if (mode === 'list') {
  console.log(listPortalKeys().join('\n'))
  process.exit(0)
}

const portalConfig = getPortalConfig(portalKey)
if (!portalConfig) {
  console.error(`Unknown portal: ${portalKey}`)
  console.error(`Run: npm run portals:list`)
  process.exit(1)
}

const portalDir = path.join(rootDir, 'portals', portalConfig.portalKey)
if (!fs.existsSync(portalDir)) {
  console.error(`Portal directory not found: ${portalDir}`)
  process.exit(1)
}

const run = (command, args, cwd) =>
  spawn(command, args, {
    cwd,
    env: cleanEnv,
    stdio: 'inherit',
  })

const runNpmScript = (cwd, script) =>
  process.platform === 'win32'
    ? run(process.env.ComSpec ?? 'cmd.exe', ['/d', '/s', '/c', `npm run ${script}`], cwd)
    : run('npm', ['run', script], cwd)

const serverDir = path.join(portalDir, 'server')
const clientDir = path.join(portalDir, 'client')

if (mode === 'client') {
  const child = runNpmScript(clientDir, 'dev')
  child.on('exit', (code) => process.exit(code ?? 0))
} else if (mode === 'server') {
  const child = runNpmScript(serverDir, 'dev')
  child.on('exit', (code) => process.exit(code ?? 0))
} else if (mode === 'full') {
  const children = [runNpmScript(serverDir, 'dev'), runNpmScript(clientDir, 'dev')]

  let settled = 0
  let exitCode = 0

  const terminateChildren = () => {
    for (const child of children) {
      if (!child.killed) {
        child.kill('SIGTERM')
      }
    }
  }

  process.on('SIGINT', () => {
    terminateChildren()
  })

  process.on('SIGTERM', () => {
    terminateChildren()
  })

  for (const child of children) {
    child.on('exit', (code) => {
      settled += 1

      if ((code ?? 0) !== 0 && exitCode === 0) {
        exitCode = code ?? 1
        terminateChildren()
      }

      if (settled === children.length) {
        process.exit(exitCode)
      }
    })
  }
} else {
  console.error(`Invalid mode: ${mode}`)
  console.error('Use one of: list, client, server, full')
  process.exit(1)
}
