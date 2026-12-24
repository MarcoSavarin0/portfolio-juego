'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import useMessages from './mascot/use-messages';

function Heart() {
  return <g transform="translate(68 130) scale(11)">
    <g className="pixel-heart">
      <path fill="#1b1a18" d="M1 1h1V0h3v1h2V0h3v1h1v1h1v4h-1v1h-1v1H9v1H8v1H7v1H5v-1H4V9H3V8H2V7H1V6H0V2h1z" />
      <path fill="#ff741e" d="M1 2h1V1h3v1h2V1h3v1h1v4h-1v1H9v1H8v1H7v1H5V9H4V8H3V7H2V6H1z" />
      <path fill="#fff3d9" d="M2 2h2v1H3v1H2z" />
    </g>
  </g>;
}

function PixelMonitor({ message }) {
  const lines = message.split('\n');
  return <svg className="pixel-monitor" aria-hidden="true" viewBox="0 0 100 100">
    <path fill="#211e1c" d="M9 4h82v5h5v80h-6v6H10v-6H4V9h5z" />
    <path fill="#b69a7d" d="M9 10h82v74h-7v6H16v-6H9z" />
    <path fill="#ffedce" d="M9 9h78v71H9z" />
    <rect fill="#232024" x="14" y="14" width="68" height="53" rx="7" />
    <path fill="#423732" d="M50 72h27v4H50z" />
    <g fill="#ff801e">
      <path d="M17 71h6v6h-6z" />
      {message ? lines.map((line, index) => <text key={index} x="48" y={46 + (index - (lines.length - 1) / 2) * 18}
        fontFamily="monospace" fontWeight="bold" textAnchor="middle" fontSize="16">{line}</text>)
        : <path d="M37 25h6v12h-6zm16 0h6v12h-6zM28 43h6v5h-6zm6 5h6v5h-6zm6 5h16v5H40zm16-5h6v5h-6zm6-5h6v5h-6z" />}
    </g>
  </svg>;
}

// Only watch the part of the viewport occupied by the small computer.
function watchControls(button, setActive) {
  const covered = new Set();
  const corner = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) covered.add(entry.target);
      else covered.delete(entry.target);
    }
    button.toggleAttribute('data-aside', covered.size > 0);
    setActive(covered.size === 0);
  }, {
    rootMargin: `${-button.offsetTop}px 0px 0px ${-button.offsetLeft}px`,
  });
  document.querySelectorAll('.service summary span, #tiempo input, #consulta textarea, main .primary, footer a')
    .forEach(control => corner.observe(control));
  return corner;
}

function useFloatingComputer(home) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const slot = home.current;
    const button = slot.querySelector('button');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let flight;
    let controls;
    let initialized = false;

    function updateCorner() {
      controls?.disconnect();
      if (button.hasAttribute('data-floating')) {
        controls = watchControls(button, setActive);
      } else {
        setActive(false);
        button.removeAttribute('data-aside');
      }
    }

    // Observe the reserved space, since the button itself stays in view once fixed.
    const observer = new IntersectionObserver(([entry]) => {
      const { bottom, height } = entry.boundingClientRect;
      const floating = button.hasAttribute('data-floating');
      // Different thresholds keep small scroll reversals from retriggering the trip.
      const shouldFloat = bottom < height * (floating ? .35 : .15);
      const animate = initialized && !reduced.matches && bottom > -height;
      initialized = true;
      if (floating === shouldFloat) return;

      const from = button.getBoundingClientRect();
      flight?.cancel();
      button.toggleAttribute('data-floating', shouldFloat);
      updateCorner();
      if (!animate) return;

      const to = button.getBoundingClientRect();
      const dx = from.left + from.width / 2 - to.left - to.width / 2;
      const dy = from.top + from.height / 2 - to.top - to.height / 2;
      // The monitor occupies about three fifths of the original composition.
      const scale = from.width / to.width * (shouldFloat ? .6 : 1 / .6);
      flight = button.animate([
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
        { transform: 'none' },
      ], { duration: 460, easing: 'cubic-bezier(.22,.78,.24,1)' });
    }, { threshold: [0, .15, .35, 1] });
    observer.observe(slot);
    window.addEventListener('resize', updateCorner);
    return () => {
      window.removeEventListener('resize', updateCorner);
      controls?.disconnect();
      observer.disconnect();
      flight?.cancel();
    };
  }, [home]);
  return active;
}

export default function Computer() {
  const home = useRef(null);
  const active = useFloatingComputer(home);
  const { message, nextMessage } = useMessages(active);
  const canvas = useRef(null);
  const scene = useRef(null);
  const eyes = useRef(null);
  const [renderer, setRenderer] = useState('poster');
  const [ready, setReady] = useState(false);
  const [expression, setExpression] = useState('blink');
  const pendingGreeting = useRef(false);

  useEffect(() => {
    scene.current?.setMessage(message);
  }, [message, renderer]);

  useEffect(() => {
    const element = canvas.current;
    if (new URLSearchParams(window.location.search).get('vista') === 'pixel') {
      setRenderer('pixel');
      return;
    }
    let disposed = false;
    let visible = false;
    let loading = false;

    function lost() {
      scene.current?.dispose();
      scene.current = null;
      setRenderer('pixel');
    }

    async function prepare() {
      if (loading || disposed) return;
      loading = true;
      try {
        const gl = element.getContext('webgl2', { alpha: true, antialias: true });
        if (!gl) return lost();
        const { createScene } = await import('./mascot/scene');
        if (disposed) return;
        if (gl.isContextLost()) return lost();
        scene.current = createScene(element, gl);
        scene.current.visibility(visible);
        if (pendingGreeting.current) scene.current.greet();
        setRenderer('three');
      } catch (error) {
        if (disposed) return;
        lost();
        console.warn('Se mantiene la ilustración en pixel art.', error);
      }
    }

    function update() {
      if (visible && !document.hidden && !scene.current) prepare();
      scene.current?.visibility(visible);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener('visibilitychange', update);
    element.addEventListener('webglcontextlost', lost);
    return () => {
      disposed = true;
      observer.disconnect();
      element.removeEventListener('webglcontextlost', lost);
      document.removeEventListener('visibilitychange', update);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  function lookAt(event) {
    if (scene.current) return scene.current.aim(event);
    if (!eyes.current || event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - .51;
    const y = (event.clientY - box.top) / box.height - .29;
    // Move in pixel-sized steps within the monitor's glass.
    eyes.current.setAttribute('transform', 'translate(' + Math.round(x * 8) * 10 + ' ' + Math.round(y * 4) * 7 + ')');
  }

  function greet(event) {
    if (scene.current) {
      if (event.type === 'click') scene.current.activate(event, nextMessage);
      else scene.current.greet();
      return;
    }
    if (active) {
      if (event.type === 'click') nextMessage();
      return;
    }
    if (renderer === 'poster') pendingGreeting.current = true;
    setExpression('greeting');
  }

  function rest(event) {
    if (event.animationName === 'blink' || event.target.classList.contains('pixel-heart')) {
      setExpression('idle');
    }
  }

  return <div className="computer-home" ref={home}>
    <button type="button" className="computer" data-renderer={renderer}
      aria-label={active ? 'Mostrar otra frase en la compu' : 'Saludar a la compu'}
      aria-description={message ? message.replace('\n', ' ') : undefined}
      onPointerEnter={event => { if (event.pointerType === 'mouse') greet(event); }}
      onPointerDown={event => scene.current?.beginDrag(event)}
      onPointerMove={lookAt}
      onPointerUp={event => scene.current?.endDrag(event)}
      onPointerCancel={event => scene.current?.endDrag(event)}
      onLostPointerCapture={event => scene.current?.endDrag(event)}
      onPointerLeave={event => {
        if (event.pointerType !== 'mouse') return;
        scene.current?.reset();
        eyes.current?.removeAttribute('transform');
      }}
      onClick={greet}>
      <Image priority fetchPriority="high" src={renderer === 'pixel' ? '/escritorio.png' : '/compu.webp'}
        width={1402} height={1122} alt="" unoptimized={renderer !== 'pixel'}
        onLoad={() => { if (renderer === 'pixel') setReady(true); }}
        sizes="(max-width: 760px) 85vw, (max-width: 1340px) 42vw, 540px" />
      <canvas ref={canvas} aria-hidden="true" />
      {renderer !== 'three' && <PixelMonitor message={message} />}
      {ready && renderer === 'pixel' && <svg aria-hidden="true" onAnimationEnd={rest} viewBox="0 0 1402 1122" fill="#fc6701">
        {/* The screen uses the illustration's intrinsic coordinates and tilt. */}
        <g transform="rotate(2.6 717 321)">
          <path fill="#282529" d="M621 260h192v123H621z"/>
          <g ref={eyes}>
            <g className={expression}>
              <path className="eye" d="M637 278h36v86h-36z"/>
              <path className="eye right-eye" d="M762 278h36v86h-36z"/>
              <path className="wink" d="M805 280h-22v12h-21v14h-17v30h17v14h21v12h22v-25h-17v-10h-18v-12h18v-10h17z"/>
            </g>
          </g>
        </g>
        {expression === 'greeting' && <Heart />}
      </svg>}
    </button>
  </div>;
}
