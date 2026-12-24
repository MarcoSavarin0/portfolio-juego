import { experience } from './experience';

// A read-only filesystem populated from the same project records as the desktop.
export const home = '/home/marco';

export function buildFiles(projects, github, linkedin) {
  const files = new Map([
    ['/', null], ['/home', null], [home, null], [home + '/proyectos', null],
    [home + '/sobre-mi.txt', 'Marco Savarino · Desarrollador de software\n' + github],
    [home + '/contacto.txt', 'LinkedIn: ' + linkedin],
  ]);
  for (const project of projects) {
    const directory = home + '/proyectos/' + project.id;
    files.set(directory, null);
    files.set(directory + '/README.md', [project.title, project.category, project.detail, project.live, project.url].filter(Boolean).join('\n\n'));
  }
  const directory = home + '/experiencia';
  files.set(directory, null);
  for (const job of experience) {
    files.set(directory + '/' + job.id + '.txt', [job.company, job.role, job.note, job.detail].filter(Boolean).join('\n'));
  }
  return files;
}

export function shortPath(path) {
  return path === home || path.startsWith(home + '/') ? '~' + path.slice(home.length) : path;
}

function resolve(files, cwd, input) {
  const absolute = input === '~' || input.startsWith('~/') ? home + input.slice(1) : input;
  const parts = absolute.startsWith('/') ? [] : cwd.split('/').filter(Boolean);
  for (const segment of absolute.split('/')) {
    const parent = '/' + parts.join('/');
    if (files.get(parent) !== null) throw new Error(parent + ': no es una carpeta');
    if (segment === '' || segment === '.') continue;
    if (segment === '..') parts.pop();
    else parts.push(segment);
    const path = '/' + parts.join('/');
    if (!files.has(path)) throw new Error(path + ': no existe');
  }
  return '/' + parts.join('/');
}

function children(files, directory) {
  const prefix = directory === '/' ? '/' : directory + '/';
  return [...files.keys()].filter(path => path.startsWith(prefix) && path !== directory && !path.slice(prefix.length).includes('/'))
    .sort().map(path => path.slice(prefix.length) + (files.get(path) === null ? '/' : ''));
}

const help = [
  'pwd            Mostrar la ruta absoluta',
  'ls [ruta]      Listar una carpeta',
  'cd [ruta]      Cambiar de carpeta (~, .., / o -)',
  'cat archivo    Leer uno o varios archivos',
  'whoami         Mostrar el usuario',
  'history        Ver los comandos de esta sesión',
  'clear          Limpiar la pantalla',
  '↑ / ↓          Recuperar comandos anteriores',
  '',
  'Atajos: proyectos, abrir <proyecto>, experiencia, sobre-mi, contacto',
].join('\n');

export function execute(files, command, cwd, previous, history) {
  const [name, ...args] = command.trim().split(/\s+/);
  const arg = args[0];
  try {
    switch (name.toLowerCase()) {
      case 'cd': {
        if (args.length > 1) throw new Error('uso: cd [ruta]');
        if (arg === '-' && !previous) throw new Error('todavía no hay carpeta anterior');
        const path = resolve(files, cwd, arg === '-' ? previous : arg || home);
        if (files.get(path) !== null) throw new Error(path + ': no es una carpeta');
        return { cwd: path, previous: cwd, text: arg === '-' ? path : '' };
      }
      case 'ls': {
        if (args.length > 1) throw new Error('uso: ls [ruta]');
        const path = resolve(files, cwd, arg || '.');
        return { text: files.get(path) === null ? children(files, path).join('  ') : path.split('/').at(-1) };
      }
      case 'cat': {
        if (!args.length) throw new Error('uso: cat archivo');
        const text = args.map(arg => {
          const path = resolve(files, cwd, arg);
          if (files.get(path) === null) throw new Error(path + ': es una carpeta');
          return files.get(path);
        }).join('\n');
        return { text };
      }
      case 'pwd': return { text: cwd };
      case 'whoami': return { text: 'marco' };
      case 'clear': return { clear: true };
      case 'history': return { text: history.map((line, i) => (i + 1) + '  ' + line).join('\n') };
      case 'ayuda':
      case 'help': return { text: help };
      default: return { shortcut: command };
    }
  } catch (error) {
    return { text: name + ': ' + error.message, error: true };
  }
}
