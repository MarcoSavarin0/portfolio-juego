'use client';

import { useState } from 'react';

const SIZE = 9;
const MINES = 10;
const TOTAL = SIZE * SIZE;

function neighbors(index) {
  const x = index % SIZE;
  const y = Math.floor(index / SIZE);
  const result = [];
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if ((dx || dy) && x + dx >= 0 && x + dx < SIZE && y + dy >= 0 && y + dy < SIZE) {
        result.push((y + dy) * SIZE + x + dx);
      }
    }
  }
  return result;
}

function makeBoard(first) {
  const safe = new Set([first, ...neighbors(first)]);
  const candidates = Array.from({ length: TOTAL }, (_, index) => index).filter(index => !safe.has(index));
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  const mines = new Set(candidates.slice(0, MINES));
  return Array.from({ length: TOTAL }, (_, index) => ({
    mine: mines.has(index),
    count: neighbors(index).filter(cell => mines.has(cell)).length,
    revealed: false,
    flagged: false,
  }));
}

function emptyBoard() {
  return Array.from({ length: TOTAL }, () => ({ mine: false, count: 0, revealed: false, flagged: false }));
}

export default function Minesweeper() {
  const [board, setBoard] = useState(emptyBoard);
  const [started, setStarted] = useState(false);
  const [status, setStatus] = useState('playing');
  const [flagMode, setFlagMode] = useState(false);
  const [message, setMessage] = useState('Descubrí las casillas sin minas.');

  function reset() {
    setBoard(emptyBoard());
    setStarted(false);
    setStatus('playing');
    setFlagMode(false);
    setMessage('Descubrí las casillas sin minas.');
  }

  function flag(index) {
    if (status !== 'playing' || board[index].revealed) return;
    const next = board.map((cell, i) => i === index ? { ...cell, flagged: !cell.flagged } : cell);
    setBoard(next);
  }

  function reveal(index) {
    if (status !== 'playing' || board[index].revealed || board[index].flagged) return;
    const next = started
      ? board.map(cell => ({ ...cell }))
      : makeBoard(index).map((cell, i) => ({ ...cell, flagged: board[i].flagged }));
    setStarted(true);
    if (next[index].mine) {
      next[index].revealed = true;
      setBoard(next);
      setStatus('lost');
      setMessage('Encontraste una mina. Podés iniciar otra partida.');
      return;
    }
    const pending = [index];
    while (pending.length) {
      const position = pending.pop();
      const cell = next[position];
      if (cell.revealed || cell.flagged || cell.mine) continue;
      cell.revealed = true;
      if (cell.count === 0) pending.push(...neighbors(position).filter(i => !next[i].revealed));
    }
    const won = next.filter(cell => cell.revealed).length === TOTAL - MINES;
    setBoard(next);
    if (won) {
      setStatus('won');
      setMessage('¡Ganaste! Descubriste todas las casillas seguras.');
    }
  }

  const flags = board.filter(cell => cell.flagged).length;
  return <div className="mines-game">
    <div className="mines-toolbar">
      <strong>Minas: {MINES}</strong>
      <span>Marcas: {flags}</span>
      <button onClick={reset}>Nueva partida</button>
    </div>
    <p className="mines-message" aria-live="polite">{message}</p>
    <div className="mines-board" role="group" aria-label="Tablero de Buscaminas">
      {board.map((cell, index) => {
        const showMine = cell.mine && (cell.revealed || status === 'lost');
        const content = showMine ? '✹' : cell.flagged ? '⚑' : cell.revealed && cell.count ? cell.count : '';
        const description = showMine ? 'mina' : cell.flagged ? 'marcada' :
          cell.revealed ? (cell.count ? cell.count + ' minas alrededor' : 'vacía') : 'sin descubrir';
        return <button
          key={index}
          className={`mine-cell ${cell.revealed ? 'revealed' : ''} ${showMine ? 'mine' : ''} number-${cell.count}`}
          aria-label={`Fila ${Math.floor(index / SIZE) + 1}, columna ${index % SIZE + 1}, ${description}`}
          onClick={() => flagMode ? flag(index) : reveal(index)}
          onContextMenu={event => { event.preventDefault(); flag(index); }}
        >{content}</button>;
      })}
    </div>
    <div className="mines-mode">
      <button aria-pressed={!flagMode} onClick={() => setFlagMode(false)}>Descubrir</button>
      <button aria-pressed={flagMode} onClick={() => setFlagMode(true)}>Marcar mina</button>
    </div>
    <p className="mines-hint">También podés marcar con clic derecho. El primer intento es seguro.</p>
  </div>;
}
