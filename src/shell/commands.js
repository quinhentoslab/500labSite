import { subscribers } from '../data/channel.js'
import { folders, normalize } from './files.js'

const HOME = '/home/visitante'

// Linhas de saída, desenhadas em components/Shell.jsx
const text = (value, tone) => ({ type: 'text', text: value, tone })
// from: pasta onde os arquivos da lista estão
const names = (list, from) => ({ type: 'names', names: list, from })
const fail = (message) => ({ lines: [text(message, 'error')], failed: true })

const folderNames = Object.keys(folders)
const listFolders = () => names(folderNames.map((name) => ({ name, folder: true })))
const listFiles = (folder) => names(folders[folder].files.map(({ name }) => ({ name })), folder)

const showFolder = (folder) => [
  text(folders[folder].title, 'title'),
  ...folders[folder].files.map((file, index) => ({ type: 'file', number: index + 1, file })),
]

// Só existem dois níveis: a pasta inicial (cwd = '') e as pastas do site.
// Devolve { folder } ou { folder, file }; null quando o caminho não existe.
function find(path, cwd) {
  let rest = normalize(path)
  let folder = cwd
  if (rest === '~' || rest.startsWith('~/')) [folder, rest] = ['', rest.slice(2)]
  else if (rest === HOME || rest.startsWith(`${HOME}/`)) [folder, rest] = ['', rest.slice(HOME.length + 1)]
  else if (rest.startsWith('/')) return null

  let file = null
  for (const part of rest.split('/')) {
    if (!part || part === '.') continue
    if (file) return null
    if (part === '..') {
      folder = ''
    } else if (!folder) {
      if (!folderNames.includes(part)) return null
      folder = part
    } else {
      const { files } = folders[folder]
      file = files.find(({ name }) => name === part) ?? (/^\d+$/.test(part) ? files[part - 1] : null)
      if (!file) return null
    }
  }
  return { folder, file }
}

// Como o CDPATH do bash: o que não existe aqui é procurado na pasta inicial.
// Assim "cd temas" funciona mesmo dentro de ~/videos.
const resolve = (path, cwd) => find(path, cwd) ?? find(path, '')

const missing = (command, path) => fail(`${command}: ${path}: Arquivo ou diretório inexistente`)

const commands = {
  help: {
    about: 'mostra esta lista',
    run: () => ({
      lines: [
        text('Comandos disponíveis', 'title'),
        ...Object.entries(commands)
          .filter(([, { about }]) => about)
          .map(([name, { usage, about }]) => ({ type: 'help', name: usage ?? name, about })),
        text('Tab completa, ↑ e ↓ repetem comandos e Esc fecha.', 'muted'),
      ],
    }),
  },
  cd: {
    usage: 'cd <pasta>',
    about: 'entra na pasta e mostra o conteúdo (ex.: cd videos)',
    run: ([path = '~'], { cwd, previous }) => {
      const found = path === '-' ? { folder: previous } : resolve(path, cwd)
      if (!found) return missing('cd', path)
      if (found.file) return fail(`cd: ${path}: Não é um diretório`)
      return { cwd: found.folder, lines: found.folder ? showFolder(found.folder) : [listFolders()] }
    },
  },
  ls: {
    usage: 'ls [-l] [pasta]',
    about: 'lista os arquivos; com -l, mostra os detalhes',
    run: (args, { cwd }) => {
      const long = args.some((arg) => /^-\w*l/.test(arg))
      const path = args.find((arg) => !arg.startsWith('-')) ?? '.'
      const found = resolve(path, cwd)
      if (!found) return missing('ls', path)
      if (found.file) return { lines: [names([{ name: found.file.name }], found.folder)] }
      if (!found.folder) return { lines: [listFolders()] }
      return { lines: long ? showFolder(found.folder) : [listFiles(found.folder)] }
    },
  },
  cat: {
    usage: 'cat <arquivo>',
    about: 'mostra um arquivo, pelo nome ou pelo número',
    run: ([path], { cwd }) => {
      if (!path) return fail('cat: informe um arquivo (ex.: cat 1)')
      const found = resolve(path, cwd)
      if (!found) return missing('cat', path)
      if (!found.file) return fail(`cat: ${path}: É um diretório`)
      return { lines: [{ type: 'file', file: found.file, full: true }] }
    },
  },
  open: {
    usage: 'open <arquivo>',
    about: 'abre o link do arquivo; numa pasta, vai até a seção do site',
    run: ([path = '.'], { cwd }) => {
      const found = resolve(path, cwd)
      if (!found) return missing('open', path)
      if (!found.file) return { lines: [], section: found.folder || 'inicio' }
      if (!found.file.url) return fail(`open: ${found.file.name}: não tem link. Use cat para ler.`)
      return { lines: [text(`Abrindo ${found.file.title}…`, 'muted')], url: found.file.url }
    },
  },
  tree: {
    about: 'mostra todas as pastas e arquivos',
    run: () => ({
      lines: [text(['~', ...folderNames.flatMap((folder, i) => {
        const last = i === folderNames.length - 1
        const { files } = folders[folder]
        return [
          `${last ? '└──' : '├──'} ${folder}`,
          ...files.map(({ name }, j) => `${last ? ' ' : '│'}   ${j === files.length - 1 ? '└──' : '├──'} ${name}`),
        ]
      })].join('\n'))],
    }),
  },
  pwd: {
    about: 'mostra a pasta atual',
    run: (_, { cwd }) => ({ lines: [text(cwd ? `${HOME}/${cwd}` : HOME)] }),
  },
  theme: {
    usage: 'theme [dark|light]',
    about: 'troca entre o modo claro e o escuro',
    run: ([value], { theme }) => {
      const next = value ? normalize(value) : theme === 'dark' ? 'light' : 'dark'
      if (next !== 'dark' && next !== 'light') return fail('theme: use dark ou light')
      return { lines: [text(`Tema: ${next}`)], theme: next }
    },
  },
  neofetch: {
    about: 'mostra as informações do sistema',
    run: (_, { theme }) => ({
      lines: [
        text('visitante@500lab', 'title'),
        ...[
          ['SO', '500 Lab Linux (no navegador)'],
          ['Shell', 'bash de laboratório'],
          ['Tema', theme],
          ...(subscribers ? [['Inscritos', subscribers]] : []),
          ['Vídeos', `${folders.videos.files.length} mais recentes`],
          ['Wallpapers', String(folders.wallpapers.files.length)],
        ].map(([name, about]) => ({ type: 'help', name, about })),
      ],
    }),
  },
  whoami: { about: 'mostra o usuário', run: () => ({ lines: [text('visitante')] }) },
  date: {
    about: 'mostra a data e a hora',
    run: () => ({ lines: [text(new Date().toLocaleString('pt-BR', { dateStyle: 'full', timeStyle: 'medium' }))] }),
  },
  echo: { usage: 'echo <texto>', about: 'repete o texto', run: (args) => ({ lines: [text(args.join(' '))] }) },
  history: {
    about: 'mostra os comandos digitados',
    run: (_, { history }) => ({ lines: [text(history.map((line, i) => `${String(i + 1).padStart(4)}  ${line}`).join('\n'))] }),
  },
  clear: { about: 'limpa a tela', run: () => ({ lines: [], clear: true }) },
  exit: { about: 'fecha o terminal', run: () => ({ lines: [], exit: true }) },
  // Sem "about": funcionam, mas não aparecem no help
  uname: { run: () => ({ lines: [text('Linux 500lab')] }) },
  sudo: { run: () => fail('visitante não está no arquivo sudoers. Este incidente será relatado.') },
  rm: { run: () => fail('rm: Permissão negada. Boa tentativa :)') },
}

const aliases = { ajuda: 'help', man: 'help', dir: 'ls', ll: 'ls', 'xdg-open': 'open', fastfetch: 'neofetch', cls: 'clear', quit: 'exit' }

const split = (input) => (input.match(/"[^"]*"|'[^']*'|\S+/g) ?? []).map((arg) => arg.replace(/^(["'])(.*)\1$/, '$2'))

function runOne(input, context) {
  const [typed, ...args] = split(input)
  if (!typed) return { lines: [] }
  const name = typed.toLowerCase()
  const command = Object.hasOwn(aliases, name) ? aliases[name] : name
  if (!Object.hasOwn(commands, command)) {
    return fail(`${typed}: comando não encontrado. Digite help para ver a lista.`)
  }
  return commands[command].run(name === 'll' ? ['-l', ...args] : args, context)
}

// Executa a linha digitada; "a && b" só roda b se a der certo.
export function run(input, context) {
  const result = { cwd: context.cwd, previous: context.previous, lines: [] }
  for (const part of input.split('&&')) {
    const { lines, failed, cwd, ...effects } = runOne(part, { ...context, cwd: result.cwd, previous: result.previous })
    if (effects.clear) result.lines = []
    result.lines.push(...lines)
    if (cwd !== undefined) [result.previous, result.cwd] = [result.cwd, cwd]
    Object.assign(result, effects)
    if (failed) break
  }
  return result
}

const commonPrefix = (words) =>
  words.reduce((a, b) => {
    let i = 0
    while (i < a.length && a[i] === b[i]) i++
    return a.slice(0, i)
  })

// Tab: completa o comando ou o caminho. Com várias opções, vai até onde são iguais e as devolve.
export function complete(input, cwd) {
  const start = input.lastIndexOf(' ') + 1
  const word = normalize(input.slice(start))
  const isCommand = !input.slice(0, start).trim() || input.slice(0, start).trim().endsWith('&&')

  let base = ''
  let options
  if (isCommand) {
    options = Object.keys(commands).filter((name) => commands[name].about)
  } else {
    base = word.slice(0, word.lastIndexOf('/') + 1)
    const found = resolve(base || '.', cwd)
    if (!found || found.file) return { input, options: [] }
    options = found.folder ? folders[found.folder].files.map(({ name }) => name) : folderNames
  }
  const startsWithWord = (name) => name.startsWith(word.slice(base.length))
  let matches = options.filter(startsWithWord)
  if (!matches.length && !isCommand && !base) matches = folderNames.filter(startsWithWord)
  if (!matches.length) return { input, options: [] }
  const end = matches.length === 1 && isCommand ? ' ' : ''
  return { input: input.slice(0, start) + base + commonPrefix(matches) + end, options: matches.length > 1 ? matches : [] }
}
