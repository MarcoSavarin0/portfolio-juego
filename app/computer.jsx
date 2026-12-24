'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

function Heart() {
  return <g transform="translate(68 130) scale(11)">
    <g className="pixel-heart">
      <path fill="#1b1a18" d="M1 1h1V0h3v1h2V0h3v1h1v1h1v4h-1v1h-1v1H9v1H8v1H7v1H5v-1H4V9H3V8H2V7H1V6H0V2h1z" />
      <path fill="#ff741e" d="M1 2h1V1h3v1h2V1h3v1h1v4h-1v1H9v1H8v1H7v1H5V9H4V8H3V7H2V6H1z" />
      <path fill="#fff3d9" d="M2 2h2v1H3v1H2z" />
    </g>
  </g>;
}

export default function Computer() {
  const canvas = useRef(null);
  const scene = useRef(null);
  const eyes = useRef(null);
  const [renderer, setRenderer] = useState('poster');
  const [ready, setReady] = useState(false);
  const [expression, setExpression] = useState('blink');
  const pendingGreeting = useRef(false);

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
      if (event.type === 'click') scene.current.activate(event);
      else scene.current.greet();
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

  return <button type="button" className="computer" data-renderer={renderer} aria-label="Saludar a la compu"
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
  </button>;
}
