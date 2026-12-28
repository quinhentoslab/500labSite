import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import ExternalLink from './ExternalLink.jsx'
import { complete, run } from '../shell/commands.js'

const welcome = [
  { type: 'text', text: 'Bem-vindo ao terminal do 500 Lab.', tone: 'title' },
  { type: 'text', text: 'Digite cd videos para ver os últimos vídeos ou help para ver os comandos.', tone: 'muted' },
]

const start = () => [...welcome, ...run('ls', { cwd: '' }).lines]

// Símbolos dos botões da janela, visíveis ao passar o mouse, como no macOS
const LightIcon = ({ path }) => (
  <svg viewBox="0 0 12 12" aria-hidden="true"><path d={path} /></svg>
)

const Prompt = ({ cwd }) => (
  <span className="sh-prompt">
    <span className="sh-user">visitante@500lab</span>:<span className="sh-path">~{cwd && `/${cwd}`}</span>$
  </span>
)

function File({ number, file, full }) {
  const { title, tag, text, url, sponsored } = file
  return (
    <div className="sh-file">
      {number && <span className="sh-number">{number}</span>}
      <div>
        {tag && <span className="sh-tag">[{tag}]</span>}{' '}
        {url ? <ExternalLink href={url} rel={sponsored ? 'sponsored noopener' : 'noopener'}>{title}</ExternalLink> : <strong>{title}</strong>}
        {text && <div className={full ? 'sh-text' : 'sh-text sh-muted'}>{text}</div>}
      </div>
    </div>
  )
}

function Line({ line, onRun }) {
  switch (line.type) {
    case 'prompt':
      return <div className="sh-text"><Prompt cwd={line.cwd} /> {line.text}</div>
    case 'file':
      return <File {...line} />
    case 'help':
      return <div className="sh-help"><span>{line.name}</span><span>{line.about}</span></div>
    case 'names':
      return (
        <div className="sh-names">
          {line.names.map(({ name, folder }) => (
            <button key={name} type="button" className={folder ? 'sh-folder' : ''} onClick={() => onRun(name, folder)}>
              {name}{folder && '/'}
            </button>
          ))}
        </div>
      )
    default:
      return <div className={`sh-text sh-${line.tone ?? 'plain'}`}>{line.text}</div>
  }
}

export default function Shell({ ref, theme, toggleTheme }) {
  const dialog = useRef(null)
  const input = useRef(null)
  const screen = useRef(null)
  const [lines, setLines] = useState(start)
  const [cwd, setCwd] = useState('')
  const [previous, setPrevious] = useState('')
  const [value, setValue] = useState('')
  const [history, setHistory] = useState([])
  const [position, setPosition] = useState(0) // onde ↑ e ↓ estão no histórico
  const [expanded, setExpanded] = useState(false)

  // Mantém a linha de comando à vista depois de cada resposta
  useEffect(() => {
    screen.current.scrollTop = screen.current.scrollHeight
  }, [lines])

  const open = () => {
    dialog.current.showModal()
    input.current.focus()
    screen.current.scrollTop = screen.current.scrollHeight
  }

  // Quem abre o terminal é o botão do cabeçalho
  useImperativeHandle(ref, () => ({ open }))

  // Minimizar (ou Esc) guarda a sessão; encerrar (ou o comando exit) começa outra na próxima vez
  const minimize = () => dialog.current.close()
  const quit = () => {
    dialog.current.close()
    setLines(start)
    setCwd('')
    setPrevious('')
    setValue('')
    setExpanded(false)
  }

  const execute = (command) => {
    const nextHistory = command.trim() ? [...history, command.trim()] : history
    const result = run(command, { cwd, previous, theme, history: nextHistory })

    setHistory(nextHistory)
    setPosition(nextHistory.length)
    setValue('')
    setCwd(result.cwd)
    setPrevious(result.previous)
    setLines(result.clear ? result.lines : [...lines, { type: 'prompt', cwd, text: command }, ...result.lines])

    if (result.theme && result.theme !== theme) toggleTheme()
    if (result.url?.startsWith('mailto:')) window.location.href = result.url
    else if (result.url) window.open(result.url, '_blank', 'noopener')
    if (result.exit) quit()
    if (result.section) minimize()
    if (result.section) {
      window.location.hash = result.section
      document.getElementById(result.section)?.scrollIntoView()
    }
  }

  // Clique em um nome da lista. O caminho completo vale mesmo se a pasta já mudou.
  const runName = (from) => (name, folder) => {
    execute(folder ? `cd ~/${name}` : `cat ~/${from}/${name}`)
    if (window.matchMedia('(hover: hover)').matches) input.current.focus()
  }

  const browseHistory = (step) => {
    const next = Math.min(Math.max(position + step, 0), history.length)
    setPosition(next)
    setValue(history[next] ?? '')
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault()
      browseHistory(event.key === 'ArrowUp' ? -1 : 1)
    } else if (event.key === 'Tab' && !event.shiftKey && value.trim()) {
      // Com a linha vazia, Tab segue para o próximo botão, como no resto do site
      event.preventDefault()
      const { input: completed, options } = complete(value, cwd)
      setValue(completed)
      if (options.length && completed === value) {
        setLines([...lines, { type: 'prompt', cwd, text: value }, { type: 'text', text: options.join('   ') }])
      }
    } else if (event.ctrlKey && event.key.toLowerCase() === 'l') {
      event.preventDefault()
      setLines([])
    }
  }

  return (
    <dialog
      ref={dialog}
      className={expanded ? 'shell shell-expanded' : 'shell'}
      aria-label="Terminal do 500 Lab"
      onClick={(event) => event.target === dialog.current && minimize()}
    >
      <div className="shell-window">
        <div className="shell-bar">
            <div className="shell-lights">
              <button type="button" className="red" onClick={quit} aria-label="Encerrar terminal" title="Encerrar">
                <LightIcon path="M3.5 3.5l5 5M8.5 3.5l-5 5" />
              </button>
              <button type="button" className="yellow" onClick={minimize} aria-label="Minimizar terminal" title="Minimizar">
                <LightIcon path="M2.8 6h6.4" />
              </button>
              <button
                type="button"
                className="green"
                onClick={() => setExpanded(!expanded)}
                aria-label="Tela cheia"
                aria-pressed={expanded}
                title={expanded ? 'Restaurar tamanho' : 'Tela cheia'}
              >
                <LightIcon path={expanded ? 'M2.8 6h6.4' : 'M2.8 6h6.4M6 2.8v6.4'} />
              </button>
            </div>
          <span>visitante@500lab: ~{cwd && `/${cwd}`}</span>
        </div>
        <div
          ref={screen}
          className="shell-screen"
          onClick={(event) => {
            // Clicar na tela foca a linha de comando, sem atrapalhar links nem seleção de texto
            if (!event.target.closest('a, button') && !window.getSelection().toString()) input.current.focus()
          }}
        >
          <div role="log">
            {lines.map((line, index) => <Line key={index} line={line} onRun={runName(line.from)} />)}
          </div>
          <form
            className="shell-form"
            onSubmit={(event) => {
              event.preventDefault()
              execute(value)
            }}
          >
            <Prompt cwd={cwd} />
            <input
              ref={input}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Linha de comando"
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
            />
          </form>
        </div>
      </div>
    </dialog>
  )
}
