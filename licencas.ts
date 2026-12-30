// Gera /licencas.txt com a licença do projeto e a de cada pacote que entra no site.
// Os avisos (NOTICE.md) aparecem formatados na janela de licenças.
// Percorre as `dependencies` do package.json (CSS e Sass inclusive), então uma biblioteca nova entra sozinha.
import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import type { Plugin } from 'vite'

const fileName = 'licencas.txt'
/** Licenças que permitem publicar o site; qualquer outra gera um aviso no build. */
const allowed = /^(MIT|Apache-2\.0|BSD-2-Clause|BSD-3-Clause|ISC|0BSD|OFL-1\.1|W3C|CC0-1\.0|Unlicense|MPL-2\.0)$/
/** Pacotes que não declaram a licença no padrão, já conferidos. Vale só para a versão principal citada. */
const reviewed: Record<string, string> = {
  'mapbox-gl@1': 'BSD-3-Clause',
  // Ícones sob CC BY 4.0 (exige crédito, que vai no texto da licença), fontes OFL, código MIT.
  '@fortawesome/fontawesome-free@5': 'CC-BY-4.0 AND OFL-1.1 AND MIT',
  // Licença à escolha (vale a Apache-2.0) e soma de licenças permissivas.
  'dompurify@3': '(MPL-2.0 OR Apache-2.0)',
  'victory-vendor@37': 'MIT AND ISC AND BSD-3-Clause',
}

/** Subpastas que alguns pacotes usam para as licenças do que embutem (fontes e paletas do Astryx). */
const nested = ['fonts', 'src/theme/syntax']

/** Licenças que o pacote não traz no próprio diretório: a das fontes Red Hat, que vêm no CSS do PatternFly. */
const extra: Record<string, string> = { '@patternfly/react-core': 'src/systems/patternfly/OFL-RedHatFont.txt' }

const read = (path: string) => readFileSync(path, 'utf8').trim()

/** Pasta de um pacote, procurada como o Node faz: subindo pelos node_modules. */
function find(name: string, from: string): string | undefined {
  const dir = join(from, 'node_modules', name)
  if (existsSync(join(dir, 'package.json'))) return realpathSync(dir)
  const parent = dirname(from)
  return parent === from ? undefined : find(name, parent)
}

/** Todos os pacotes de `dependencies`, diretos e indiretos. */
function dependencies(dir: string, seen = new Set<string>()) {
  const pkg = JSON.parse(read(join(dir, 'package.json')))
  for (const name of Object.keys({ ...pkg.dependencies, ...pkg.optionalDependencies })) {
    const found = find(name, dir)
    if (found && !seen.has(found)) dependencies(found, seen.add(found))
  }
  return seen
}

function notices(warn: (message: string) => void) {
  const packages = new Map<string, string>()
  for (const dir of dependencies(process.cwd())) {
    const pkg = JSON.parse(read(join(dir, 'package.json')))
    const checked = reviewed[`${pkg.name}@${String(pkg.version).split('.')[0]}`]
    const license = checked ?? String(pkg.license ?? 'não declarada')
    if (!checked && !allowed.test(license)) warn(`licença a conferir antes de publicar: ${pkg.name} (${license})`)
    const files = readdirSync(dir).filter((f) => /^(licen[cs]e|notice|copying|third[-_]?party[-_]?(licen[cs]es|notices))/i.test(f) && statSync(join(dir, f)).isFile())
    // Fontes e trechos de terceiros que vêm dentro do pacote, com licença própria.
    for (const folder of nested.filter((f) => existsSync(join(dir, f)))) {
      files.push(...readdirSync(join(dir, folder)).filter((f) => /licen[cs]e/i.test(f)).map((f) => join(folder, f)))
    }
    const author = typeof pkg.author === 'string' ? pkg.author : pkg.author?.name
    const source = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url
    const body = files.length
      ? files.map((f) => read(join(dir, f))).join('\n\n')
      : ['O pacote não traz arquivo de licença.', author && `Autor: ${author}`, source && `Código: ${source}`].filter(Boolean).join('\n')
    const more = extra[pkg.name]
    packages.set(`${pkg.name} ${pkg.version} (${license})`, more ? `${body}\n\n${read(more)}` : body)
  }
  const rule = '='.repeat(72)
  const parts = [
    read('LICENSE'),
    'BIBLIOTECAS DE TERCEIROS',
    ...[...packages].sort(([a], [b]) => a.localeCompare(b)).map(([name, body]) => `${name}\n\n${body}`),
    // Para os pacotes MIT que não trazem o próprio texto.
    `Texto da licença MIT\n\n${read('LICENSE').split('\n').slice(4).join('\n').trim()}`,
  ]
  return parts.join(`\n\n${rule}\n\n`) + '\n'
}

export function licencas(): Plugin {
  return {
    name: 'licencas',
    configureServer(server) {
      server.middlewares.use(`/${fileName}`, (_request, response) => {
        response.setHeader('content-type', 'text/plain; charset=utf-8')
        response.end(notices(console.warn))
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName, source: notices((message) => this.warn(message)) })
    },
  }
}
