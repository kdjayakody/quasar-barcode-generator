#!/usr/bin/env node

/**
 * Quasar v1 uses Webpack 4, which needs the OpenSSL legacy provider on Node 17+.
 * This wrapper keeps `yarn dev` / `yarn build` working on current Node LTS.
 */
const { spawn } = require('child_process')

const major = Number(process.versions.node.split('.')[0])
const env = { ...process.env }

if (major >= 17) {
  const flag = '--openssl-legacy-provider'
  if (!env.NODE_OPTIONS) {
    env.NODE_OPTIONS = flag
  } else if (!env.NODE_OPTIONS.includes(flag)) {
    env.NODE_OPTIONS = `${env.NODE_OPTIONS} ${flag}`
  }
}

const quasarBin = require.resolve('@quasar/app/bin/quasar')
const child = spawn(process.execPath, [quasarBin, ...process.argv.slice(2)], {
  stdio: 'inherit',
  env
})

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal)
    return
  }
  process.exit(code == null ? 1 : code)
})
