import { spawn } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { defaultPortal, getPortalConfig, listPortalKeys } from './portal-config.mjs'

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(scriptDir, '..')
const clientDir = path.join(rootDir, 'client')
const generatedConfigPath = path.join(clientDir, 'src', 'generated', 'portalConfig.ts')
const cleanEnv = Object.fromEntries(
  Object.entries(process.env).filter(([key]) => {
    const normalized = key.toLowerCase()
    return !normalized.startsWith('npm_') && normalized !== 'init_cwd'
  }),
)

const [, , action = 'dev', portalArg] = process.argv
const portalKey = portalArg ?? process.env.PORTAL ?? defaultPortal
const portalConfig = getPortalConfig(portalKey)

if (!portalConfig) {
  console.error(`Unknown portal: ${portalKey}`)
  console.error(`Available portals: ${listPortalKeys().join(', ')}`)
  process.exit(1)
}

if (!['dev', 'build', 'lint', 'preview'].includes(action)) {
  console.error(`Invalid client action: ${action}`)
  console.error('Use one of: dev, build, lint, preview')
  process.exit(1)
}

const renderPortalConfigSource = (config) => `export const defaultPortalConfig = {
  portalKey: ${JSON.stringify(config.portalKey)},
  productLabel: ${JSON.stringify(config.portalProduct)},
  portalTitle: ${JSON.stringify(config.portalName)},
  portalSubtitle: ${JSON.stringify(config.portalSubtitle)},
  storageNamespace: ${JSON.stringify(config.portalStorageNamespace)},
  sections: ${JSON.stringify(config.portalSections.split(',').map((section) => section.trim()).filter(Boolean))},
}
`

const originalConfig = await fs.readFile(generatedConfigPath, 'utf8').catch(() => null)
let restored = false

const restoreConfig = async () => {
  if (restored) {
    return
  }

  restored = true

  if (originalConfig === null) {
    await fs.rm(generatedConfigPath, { force: true })
    return
  }

  await fs.writeFile(generatedConfigPath, originalConfig, 'utf8')
}

await fs.mkdir(path.dirname(generatedConfigPath), { recursive: true })
await fs.writeFile(generatedConfigPath, renderPortalConfigSource(portalConfig), 'utf8')
await new Promise((resolve) => setTimeout(resolve, 300))

const child =
  process.platform === 'win32'
    ? spawn(process.env.ComSpec ?? 'cmd.exe', ['/d', '/s', '/c', `npm run ${action}`], {
        cwd: clientDir,
        env: cleanEnv,
        stdio: 'inherit',
      })
    : spawn('npm', ['run', action], {
        cwd: clientDir,
        env: cleanEnv,
        stdio: 'inherit',
      })

const stopChild = () => {
  if (!child.killed) {
    child.kill('SIGTERM')
  }
}

process.on('SIGINT', async () => {
  stopChild()
  await restoreConfig()
})

process.on('SIGTERM', async () => {
  stopChild()
  await restoreConfig()
})

child.on('error', async (error) => {
  await restoreConfig()
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})

child.on('exit', async (code, signal) => {
  await restoreConfig()

  if (signal) {
    process.exit(1)
    return
  }

  process.exit(code ?? 0)
})
