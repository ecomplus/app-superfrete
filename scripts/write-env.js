/**
 * Gera `functions/.env`, lido por `functions/__env.js` nas functions publicadas.
 * O deploy é feito pelo CLI (`npm run deploy`). A API programática do firebase-tools,
 * usada antes aqui, encerrava com exit 0 sem publicar nada (ver ecomplus/app-tiny-erp#177).
 */
require('dotenv').config()
const path = require('path')
const fs = require('fs')

require('./scripts-minification')

const { name, version } = require('../package.json')
const { SERVER_OPERATOR_TOKEN, SERVER_BASE_URI } = process.env

if (!SERVER_OPERATOR_TOKEN) {
  console.error('SERVER_OPERATOR_TOKEN não definido, deploy cancelado')
  process.exit(1)
}

const lines = [
  `PKG_NAME=${name}`,
  `PKG_VERSION=${version}`,
  `SERVER_OPERATOR_TOKEN=${JSON.stringify(SERVER_OPERATOR_TOKEN)}`
]
if (SERVER_BASE_URI) {
  lines.push(`SERVER_BASE_URI=${SERVER_BASE_URI}`)
}
fs.writeFileSync(path.resolve(__dirname, '../functions/.env'), lines.join('\n') + '\n')
console.log('functions/.env escrito')
