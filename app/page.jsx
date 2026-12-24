'use client';

import { useEffect, useRef, useState } from 'react';

import Snake from './snake';
import Minesweeper from './minesweeper';
import { projects } from './projects';
import { experience } from './experience';
import { buildFiles, execute, home, shortPath } from './shell';

const github = 'https://github.com/MarcoSavarin0';
const linkedin = 'https://www.linkedin.com/in/marco-agust%C3%ADn-savarino/';
const sections = [['proyectos', 'Proyectos'], ['experiencia', 'Experiencia'], ['sobre-mi', 'Sobre mí'], ['contacto', 'Contacto'], ['terminal', 'Terminal'], ['juego', 'Víbora'], ['minas', 'Buscaminas']];

function Output({ command, run }) {
  const normalized = command.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ');
  if (normalized === 'proyectos') {
    return <ul className="project-list">{projects.map(project => (
      <li key={project.id}>
        <button className="project" onClick={() => run('abrir ' + project.id)}>
          <i className="folder" aria-hidden="true" /><span><strong>{project.title}</strong><span className="summary">{project.category} · {project.summary}</span></span>
          <span className="open-project" aria-hidden="true">Ver proyecto <span>→</span></span>
        </button>
      </li>
    ))}</ul>;
  }
  const project = projects.find(item => normalized === 'abrir ' + item.id || normalized === 'abrir ' + item.title.toLowerCase());
  if (project) return <>
    <h2>{project.title}</h2>
    <p>{project.detail}</p>
    {project.live && <p><a href={project.live}>Visitar sitio ↗</a></p>}
    {project.url && <p><a href={project.url}>Ver el código en GitHub ↗</a></p>}
    <button onClick={() => run('proyectos')}>Volver a proyectos</button>
  </>;
  if (normalized === 'experiencia') {
    return <ul className="work-history">{experience.map(job => (
      <li key={job.id}>
        <strong>{job.company}</strong>
        {job.note && <small>{job.note}</small>}
        <span>{job.role}</span>
        {job.detail && <p>{job.detail}</p>}
      </li>
    ))}</ul>;
  }
  if (['sobre-mi', 'sobre mi'].includes(normalized)) return <>
    <p>Soy Marco Savarino, desarrollador de software. En este portfolio puedes explorar lo que construyo.</p>
    <a href={github}>Mi perfil en GitHub</a>
  </>;
  if (normalized === 'contacto') return <>
    <p>Puedes escribirme por LinkedIn.</p>
    <a href={linkedin}>Marco Savarino en LinkedIn</a>
  </>;
  return <>
    {normalized !== 'ayuda' && <p>Comando desconocido.</p>}
    <p>Escribe proyectos, experiencia, sobre-mi o contacto. Para ver un trabajo, prueba <button onClick={() => run('abrir portfolio')}>abrir portfolio</button>.</p>
  </>;
}

const files = buildFiles(projects, github, linkedin);

function Terminal() {
  const [cwd, setCwd] = useState(home);
  const [previous, setPrevious] = useState(null);
  const [history, setHistory] = useState([]);
  const [entries, setEntries] = useState(() => [
    { command: 'ls', cwd: home, ...execute(files, 'ls', home, null, []) },
  ]);
  const [draft, setDraft] = useState('');
  const [index, setIndex] = useState(null);
  const savedDraft = useRef('');
  const input = useRef(null);

  function run(value) {
    const command = value.trim();
    if (!command) return;
    const commands = [...history, command];
    const result = execute(files, command, cwd, previous, commands);
    setHistory(commands);
    setEntries(result.clear ? [] : [...entries, { command, cwd, ...result }]);
    if (result.cwd) {
      setCwd(result.cwd);
      setPrevious(result.previous);
    }
    setDraft('');
    setIndex(null);
    input.current?.focus({ preventScroll: true });
  }

  function recall(event) {
    if (!history.length || !['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    if (index === null) savedDraft.current = draft;
    const next = Math.min(history.length, Math.max(0, (index ?? history.length) + (event.key === 'ArrowUp' ? -1 : 1)));
    setIndex(next === history.length ? null : next);
    setDraft(history[next] ?? savedDraft.current);
  }

  useEffect(() => {
    input.current?.scrollIntoView({ block: 'nearest' });
  }, [entries]);

  return <>
    <p className="shell-help">Escribí <button onClick={() => run('ayuda')}>ayuda</button> para ver los comandos.</p>
    <div role="log" aria-label="Historial" aria-live="polite">
      {entries.map((entry, i) => <section className="entry" key={i}>
        <div className="command">marco@portfolio:{shortPath(entry.cwd)}$ {entry.command}</div>
        {entry.shortcut ? <Output command={entry.shortcut} run={run}/> :
          <pre className={entry.error ? 'shell-error' : undefined}>{entry.text}</pre>}
      </section>)}
    </div>
    <form className="shell-input" onSubmit={event => { event.preventDefault(); run(draft); }}>
      <label htmlFor="command">marco@portfolio:{shortPath(cwd)}$</label>
      <input ref={input} id="command" aria-label="Comando" value={draft}
        onChange={event => { setDraft(event.target.value); setIndex(null); }}
        onKeyDown={recall} maxLength={300} autoCapitalize="none" autoComplete="off" spellCheck="false" />
      <button type="submit" aria-label="Ejecutar comando">↵</button>
    </form>
  </>;
}

function Clock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString('es-AR', {hour: '2-digit', minute: '2-digit'}));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);
  return <time>{time}</time>;
}

const symbols = { proyectos: '▰', experiencia: '▤', 'sobre-mi': '＠', contacto: '✉', terminal: '›_', juego: '▦', minas: '✹' };
const labels = Object.fromEntries(sections);
const names = { proyectos: 'Archivos', experiencia: 'Experiencia', 'sobre-mi': 'Perfil', contacto: 'Contacto', terminal: 'Terminal', juego: 'Víbora', minas: 'Buscaminas' };

function AppIcon({ id }) {
  return <span aria-hidden="true" className={'app-icon ' + id}>
    {id === 'proyectos' ? <i className="folder"/> : symbols[id]}
  </span>;
}

function DesktopWindow({ id, layer, focused, hidden, raise, hide, close }) {
  const [file, setFile] = useState('proyectos');
  const [position, setPosition] = useState(null);
  const [maximized, setMaximized] = useState(false);
  const frame = useRef(null);
  const drag = useRef(null);

  function startDrag(event) {
    if (event.button !== 0 || maximized || event.target.closest('button')) return;
    const bounds = frame.current.getBoundingClientRect();
    drag.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event) {
    if (!drag.current) return;
    const area = frame.current.parentNode.getBoundingClientRect();
    setPosition({
      left: event.clientX - area.left - drag.current.x,
      top: event.clientY - area.top - drag.current.y,
    });
  }

  const detail = projects.find(project => file === 'abrir ' + project.id);
  return <section ref={frame} id={'win-' + id} hidden={hidden} tabIndex={-1}
    aria-label={labels[id]} onPointerDown={raise} onFocusCapture={raise}
    className={'window win-' + id + (focused ? ' focused' : '') + (maximized ? ' maximized' : '')}
    style={{ zIndex: layer, ...(position && { '--x': position.left + 'px', '--y': position.top + 'px' }) }}>
    <header className="titlebar" onPointerDown={startDrag} onPointerMove={move}
      onLostPointerCapture={() => { drag.current = null; }}
      onDoubleClick={event => { if (!event.target.closest('button')) setMaximized(current => !current); }}>
      <AppIcon id={id}/><strong>{names[id]}</strong>
      <div className="controls">
        <button title="Minimizar" aria-label="Minimizar" onClick={hide}>−</button>
        <button className="max-control" title={maximized ? 'Restaurar' : 'Maximizar'} aria-label={maximized ? 'Restaurar' : 'Maximizar'} onClick={() => setMaximized(!maximized)}>{maximized ? '❐' : '□'}</button>
        <button title="Cerrar" aria-label="Cerrar" onClick={close}>×</button>
      </div>
    </header>
    {id === 'proyectos' && <div className="location">
      <button aria-label="Volver a proyectos" disabled={!detail} onClick={() => setFile('proyectos')}>←</button>
      <span>Carpeta personal <b>/</b> Proyectos{detail && ' / ' + detail.title}</span>
    </div>}
    <div className="content">
      {id === 'terminal' ? <Terminal/> : id === 'juego' ? <Snake active={focused && !hidden}/> : id === 'minas' ? <Minesweeper/> : <>
        {!detail && <h2>{labels[id]}</h2>}
        <Output command={id === 'proyectos' ? file : id} run={setFile}/>
      </>}
    </div>
    {id === 'proyectos' && <footer>{detail ? 'Ficha de proyecto' : projects.length + ' carpetas'}</footer>}
  </section>;
}

export default function Home() {
  const [windows, setWindows] = useState([{ id: 'proyectos', hidden: false }]);
  const active = windows.filter(item => !item.hidden).at(-1)?.id;
  const nextFocus = useRef(null);
  useEffect(() => {
    if (!nextFocus.current) return;
    const target = document.getElementById(nextFocus.current);
    (target?.querySelector('input') || target)?.focus({ preventScroll: true });
    nextFocus.current = null;
  }, [windows]);

  function raise(id) {
    setWindows(current => {
      if (current.at(-1)?.id === id && !current.at(-1).hidden) return current;
      return [...current.filter(item => item.id !== id), { id, hidden: false }];
    });
  }

  function open(id) {
    if (id === active) {
      const target = document.getElementById('win-' + id);
      (target?.querySelector('input') || target)?.focus();
      return;
    }
    nextFocus.current = 'win-' + id;
    raise(id);
  }

  function dismiss(id, minimize) {
    const remaining = windows.filter(item => item.id !== id && !item.hidden);
    nextFocus.current = remaining.length ? 'win-' + remaining.at(-1).id : 'launch-' + id;
    setWindows(current => minimize
      ? current.map(item => item.id === id ? { ...item, hidden: true } : item)
      : current.filter(item => item.id !== id));
  }

  return <main className="desktop">
    <header className="panel">
      <h1>Marco Savarino</h1><span className="profession">Desarrollador de software</span>
      <Clock/><a href={linkedin}>Contactar ↗</a>
    </header>
    <div className="workspace">
      <aside className="work-widget" aria-label="Trabajo actual">
        <div className="work-widget-title">Información del sistema</div>
        <div className="work-widget-body">
          <span>Trabajo actual</span>
          <strong>{experience[0].company}</strong>
          <span>{experience[0].role}</span>
          <button onClick={() => open('experiencia')}>Ver experiencia →</button>
        </div>
      </aside>
      <nav className="launchers" aria-label="Aplicaciones">
        {sections.map(([id, label]) => <button id={'launch-' + id} key={id} onClick={() => open(id)}>
          <AppIcon id={id}/>{label}
        </button>)}
      </nav>
      {sections.map(([id]) => {
        const layer = windows.findIndex(item => item.id === id);
        if (layer < 0) return null;
        const item = windows[layer];
        return <DesktopWindow key={id} {...item} layer={layer + 1} focused={active === id}
        raise={() => raise(item.id)} hide={() => dismiss(item.id, true)} close={() => dismiss(item.id, false)}/>;
      })}
    </div>
    <nav className="tasks" aria-label="Ventanas abiertas">
      <span className="desk-name">Escritorio</span>
      {windows.map(item => <button key={item.id} aria-pressed={active === item.id} onClick={() => open(item.id)}>
        <AppIcon id={item.id}/>{names[item.id]}
      </button>)}
    </nav>
  </main>;
}
