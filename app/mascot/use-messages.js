import { useCallback, useEffect, useRef, useState } from 'react';

// Each line fits on the CRT at phone size.
const phrases = [
  '¿UN\nMATE?', '¡HOLA!', '¿TODO\nBIEN?', '¡DE\nUNA!', '¿QUÉ\nONDA?',
  'TE\nLEO', '¿SALE\nWEB?', '¡OPA!', '¿OTRO\nMATE?', '¡DALE!',
  'MODO\nMATE', '¡ACÁ\nESTOY!', '¿Y SI\nSÍ?', '¡BUEN\nPLAN!',
];

export default function useMessages(active) {
  const [message, setMessage] = useState('');
  const remaining = useRef([]);
  const last = useRef('');

  const nextMessage = useCallback(() => {
    if (!remaining.current.length) remaining.current = [...phrases];
    const pool = remaining.current;
    let index = Math.floor(Math.random() * pool.length);
    if (pool[index] === last.current) index = (index + 1) % pool.length;
    last.current = pool.splice(index, 1)[0];
    setMessage(last.current);
  }, []);

  useEffect(() => {
    if (!active) {
      setMessage('');
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    function schedule() {
      clearTimeout(timer);
      if (document.hidden) return;
      if (message) {
        timer = setTimeout(() => setMessage(''), 3400);
      } else if (!reduced.matches) {
        const delay = last.current ? 5000 + Math.random() * 3500 : 1800;
        timer = setTimeout(nextMessage, delay);
      }
    }
    schedule();
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener('change', schedule);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', schedule);
      reduced.removeEventListener('change', schedule);
    };
  }, [active, message, nextMessage]);

  return { message, nextMessage };
}
