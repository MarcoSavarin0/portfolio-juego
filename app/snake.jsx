'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const SIZE = 16;
const startSnake = [{ x: 7, y: 8 }, { x: 6, y: 8 }, { x: 5, y: 8 }];
const directions = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

function nextFood(snake) {
  const free = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (!snake.some(cell => cell.x === x && cell.y === y)) free.push({ x, y });
    }
  }
  return free.length ? free[Math.floor(Math.random() * free.length)] : null;
}

export default function Snake({ active }) {
  const [game, setGame] = useState({
    snake: startSnake,
    food: { x: 11, y: 8 },
    direction: directions.ArrowRight,
    status: 'ready',
    score: 0,
  });
  const queuedDirection = useRef(null);

  const turn = useCallback((key) => {
    const next = directions[key];
    if (!next) return;
    setGame(current => {
      if (current.status !== 'playing') return current;
      const base = current.direction;
      if (queuedDirection.current || (next.x === -base.x && next.y === -base.y)) return current;
      queuedDirection.current = next;
      return current;
    });
  }, []);

  function restart() {
    queuedDirection.current = null;
    setGame({ snake: startSnake, food: { x: 11, y: 8 }, direction: directions.ArrowRight, status: 'playing', score: 0 });
  }

  useEffect(() => {
    if (!active || game.status !== 'playing') return;
    function keydown(event) {
      if (!directions[event.key] || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      turn(event.key);
    }
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  }, [active, game.status, turn]);

  useEffect(() => {
    if (!active || game.status !== 'playing') return;
    const timer = window.setInterval(() => {
      setGame(current => {
        if (current.status !== 'playing') return current;
        const direction = queuedDirection.current || current.direction;
        queuedDirection.current = null;
        const head = { x: current.snake[0].x + direction.x, y: current.snake[0].y + direction.y };
        const eats = head.x === current.food.x && head.y === current.food.y;
        const body = eats ? current.snake : current.snake.slice(0, -1);
        if (head.x < 0 || head.y < 0 || head.x >= SIZE || head.y >= SIZE ||
            body.some(cell => cell.x === head.x && cell.y === head.y)) {
          return { ...current, direction, status: 'over' };
        }
        const snake = [head, ...body];
        const food = eats ? nextFood(snake) : current.food;
        return { snake, food, direction, status: food ? 'playing' : 'won', score: current.score + Number(eats) };
      });
    }, 150);
    return () => window.clearInterval(timer);
  }, [active, game.status]);

  const occupied = new Set(game.snake.map(cell => cell.y * SIZE + cell.x));
  const foodIndex = game.food && game.food.y * SIZE + game.food.x;
  const message = game.status === 'ready' ? 'Comé la fruta y evitá chocar.' :
    game.status === 'over' ? 'Fin de la partida' :
    game.status === 'won' ? '¡Ganaste!' :
    game.status === 'paused' ? 'Partida pausada' :
    !active ? 'Partida pausada' : 'Usá las flechas o los controles.';
  return <div className="snake-game">
    <div className="snake-top"><strong>La víbora</strong><span>Puntos: {game.score}</span></div>
    <div className="snake-board" role="img" aria-label={`Tablero de la víbora. Puntos: ${game.score}. ${message}`}>
      {Array.from({ length: SIZE * SIZE }, (_, i) => <span key={i} className={i === foodIndex ? 'food' : occupied.has(i) ? 'body' : ''} />)}
    </div>
    <div className="snake-info" aria-live="polite">{message}</div>
    <div className="snake-actions">
      {game.status === 'playing'
        ? <button onClick={() => setGame(current => ({ ...current, status: 'paused' }))}>Pausar</button>
        : game.status === 'paused'
          ? <button onClick={() => setGame(current => ({ ...current, status: 'playing' }))}>Continuar</button>
          : <button onClick={restart}>{game.status === 'ready' ? 'Jugar' : 'Jugar de nuevo'}</button>}
      <button onClick={restart}>Reiniciar</button>
    </div>
    <div className="snake-controls" aria-label="Controles de dirección">
      <button className="up" aria-label="Arriba" onClick={() => turn('ArrowUp')}>↑</button>
      <button className="left" aria-label="Izquierda" onClick={() => turn('ArrowLeft')}>←</button>
      <button className="down" aria-label="Abajo" onClick={() => turn('ArrowDown')}>↓</button>
      <button className="right" aria-label="Derecha" onClick={() => turn('ArrowRight')}>→</button>
    </div>
  </div>;
}
