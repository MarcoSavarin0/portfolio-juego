import * as THREE from 'three';
import { buildModel } from './model';
import { mesh, enamel, tube } from './shapes';

function pixelShape(parent, points, color, size, x, y, z) {
  const shape = new THREE.Shape(points.map(([u,v]) => new THREE.Vector2(u * size, v * size)));
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: size, bevelSize: size * .08, bevelThickness: size * .08, bevelSegments: 2,
  });
  geometry.center();
  return mesh(parent, geometry, enamel(color), x, y, z);
}

export function createScene(canvas, context) {
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-3.65, 3.65, 2.92, -2.92, .1, 50);
  const target = new THREE.Vector3(.08, 1.695, .18);
  scene.add(new THREE.HemisphereLight(0xfffaff, 0xffddbe, 1.5));
  const sun = new THREE.DirectionalLight(0xfff9ef, 2.02);
  sun.position.set(-4, 7, 4);
  const rim = new THREE.DirectionalLight(0xffeedb, 1.65);
  rim.position.set(1.6, 2, -5);
  scene.add(sun, rim);
  const { screen, desk, keys, letters, cup } = buildModel(scene);
  const vapor = new THREE.MeshBasicMaterial({ color: 0xab7b52, transparent: true, depthWrite: false });
  const wisps = [0, 1, 2].map(i =>
    tube(cup, vapor, [[0,0,0],[-.038,.14,0],[.032,.32,0],[0,.49,0]], .019));
  const glint = [[0,2],[2,2],[2,0],[3,0],[3,2],[5,2],[5,3],[3,3],[3,5],[2,5],[2,3],[0,3]];
  const spark = pixelShape(desk, glint, 0xff6800, .082,-2.46,3.17,.04);
  pixelShape(desk, glint, 0xff6800, .064,2.92,2.19,-.89);
  const heart = pixelShape(desk, [
    [0,5],[1,5],[1,6],[3,6],[3,5],[4,5],[4,6],[6,6],[6,5],[7,5],[7,3],[6,3],
    [6,2],[5,2],[5,1],[4,1],[4,0],[3,0],[3,1],[2,1],[2,2],[1,2],[1,3],[0,3],
  ], 0xff5c00,.1,-2.36,3,.15);

  const pointer = new THREE.Vector2();
  const ray = new THREE.Raycaster();
  const keyMatrix = new THREE.Matrix4();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const cupBounds = new THREE.Box3().setFromCenterAndSize(cup.position.clone().setY(.7), new THREE.Vector3(1.18,1.4,1.16));
  let x = 0, y = 0, last = 0, frame = 0, timer;
  let drag = null, returnTimer, suppressClick = false;
  let visible = true;
  let floating = false, message = '';
  let action = 'blink', started = performance.now(), pressed = -1;
  const durations = { blink: 830, greet: 1050, mate: 1350, key: 650, grin: 650 };

  function request() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(render);
  }

  function depress(depth) {
    keys.getMatrixAt(pressed, keyMatrix);
    keyMatrix.elements[13] = .203 - depth;
    keys.setMatrixAt(pressed, keyMatrix);
    keys.instanceMatrix.needsUpdate = true;
  }

  function play(name, key = -1) {
    if (pressed >= 0) depress(0);
    pressed = key;
    action = name;
    started = performance.now();
    request();
  }

  function render(now) {
    frame = 0;
    clearTimeout(timer);
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    const smooth = 1 - Math.exp(-(drag?.moving ? 26 : 10) * dt);
    const settle = (a,b) => Math.abs(a - b) < .002 ? b : a + (b - a) * smooth;
    x = reduced.matches ? 0 : settle(x, pointer.x);
    y = reduced.matches ? 0 : settle(y, pointer.y);
    const angle = floating ? .15 - .115 * x : .38 - .21 * x;
    const tilt = floating ? .12 + .06 * y : .305 + .083 * y;
    camera.position.setFromSphericalCoords(14, Math.PI / 2 - tilt, angle).add(target);
    camera.lookAt(target);

    const age = Math.max(0, now - started);
    const duration = durations[action];
    const active = age < duration;
    const beat = Math.min(1, age / duration);
    const still = reduced.matches;
    const sipping = active && action === 'mate';
    const greeting = active && action === 'greet';
    heart.visible = !floating && greeting;
    spark.visible = !heart.visible;
    if (heart.visible) {
      heart.position.y = still ? 3.55 : 3.06 + beat * .8;
      heart.rotation.y = angle;
      const pop = Math.min(1, beat * 5, (1 - beat) * 5);
      heart.scale.setScalar(still ? 1 : Math.max(.01, pop * (1 + .11 * Math.sin(pop * Math.PI))));
    }
    vapor.visible = sipping;
    if (sipping) {
      const t = still ? .45 : beat;
      vapor.opacity = .7 * Math.sin(Math.PI * t);
      wisps.forEach((wisp,i) => {
        wisp.position.set(.015 + .163 * i + .04 * Math.sin(t * 8 + i), 1.28 + .46 * t + (i % 2) * .16, .04);
        wisp.rotation.y = angle;
      });
    }
    if (pressed >= 0) {
      depress(age < 150 && !still ? .07 * Math.sin(Math.PI * age / 150) : 0);
      if (!active) pressed = -1;
    }
    let expression = 'smile';
    if (sipping || (active && action === 'grin')) expression = 'happy';
    if (greeting && age < 530) expression = 'wink';
    if (!still && active && action === 'blink' && age >= 700) expression = 'blink';
    screen.draw(Math.round(THREE.MathUtils.clamp(x, -1, 1) * 6), -Math.round(y * 4), expression,
      letters[pressed], floating ? message : '');
    renderer.render(scene, camera);

    // Keep the canvas asleep between discrete changes, including the first blink.
    if (!still && (pointer.x !== x || pointer.y !== y || heart.visible || sipping || (pressed >= 0 && age < 150))) {
      request();
    } else if (active && !(still && action === 'blink')) {
      let next = duration;
      if (action === 'blink' && age < 700) next = 700;
      if (expression === 'wink') next = 530;
      timer = setTimeout(request, next - age);
    }
  }

  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const compact = canvas.parentElement.hasAttribute('data-floating');
    if (compact !== floating) {
      floating = compact;
      desk.visible = !floating;
      if (floating) target.set(.18, 1.9, -.6);
      else target.set(.08, 1.695, .18);
      camera.right = floating ? 2.18 : 3.65;
      camera.top = floating ? 2.18 : 2.92;
      camera.left = -camera.right;
      camera.bottom = -camera.top;
      camera.updateProjectionMatrix();
      play('blink');
      reset();
    }
    // Keep the tiny screen sharp and repaint before the resized canvas is composited.
    const ratio = w <= 140 ? 2 : Math.min(2, window.devicePixelRatio || 1);
    renderer.setDrawingBufferSize(w, h, ratio);
    if (visible && !document.hidden) {
      cancelAnimationFrame(frame);
      render(performance.now());
    }
  }

  function beginDrag(event) {
    if (!event.isPrimary) return;
    suppressClick = false;
    if (event.pointerType === 'mouse') return;
    clearTimeout(returnTimer);
    event.currentTarget.setPointerCapture(event.pointerId);
    drag = {
      id: event.pointerId, left: event.clientX, top: event.clientY,
      x, y, width: canvas.clientWidth, moving: false,
    };
  }

  function aim(event) {
    if (drag && event.pointerId === drag.id) {
      const dx = event.clientX - drag.left;
      const dy = event.clientY - drag.top;
      // Let a tap or a vertical swipe pass through. Once turning, allow tilt too.
      if (!drag.moving && (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(dy))) return;
      drag.moving = true;
      if (reduced.matches) return;
      pointer.set(
        THREE.MathUtils.clamp(drag.x + 4 * dx / drag.width, -1.4, 1.8),
        THREE.MathUtils.clamp(drag.y + 5 * dy / drag.width, -1, 1),
      );
      request();
      return;
    }
    if (event.pointerType !== 'mouse' || reduced.matches) return;
    clearTimeout(returnTimer);
    const rect = canvas.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2);
    request();
  }

  function endDrag(event) {
    if (drag?.id !== event.pointerId) return;
    suppressClick = drag.moving;
    drag = null;
    if (pointer.x || pointer.y) returnTimer = setTimeout(reset, 300);
  }

  function reset() {
    clearTimeout(returnTimer);
    drag = null;
    pointer.set(0,0);
    request();
  }

  function greet() {
    play('greet');
  }

  function activate(event, nextMessage) {
    // Some browsers synthesize a click after releasing a captured pointer.
    if (event.detail && suppressClick) return;
    if (floating) return nextMessage();
    if (event.detail) {
      const rect = canvas.getBoundingClientRect();
      ray.setFromCamera({
        x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
        y: 1 - ((event.clientY - rect.top) / rect.height) * 2,
      },camera);
      const [hit] = ray.intersectObject(keys);
      if (hit) return play('key', hit.instanceId);
      if (ray.ray.intersectsBox(cupBounds)) return play('mate');
    }
    greet();
  }

  function visibility(inView) {
    visible = inView;
    if (visible && !document.hidden) request();
    else {
      reset();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  size();
  const resize = new ResizeObserver(size);
  resize.observe(canvas);
  reduced.addEventListener('change', reset);

  return {
    aim, beginDrag, endDrag, reset, greet, activate, visibility,
    setMessage(text) {
      if (message === text) return;
      message = text;
      if (floating && !text && !reduced.matches) play('grin');
      else request();
    },
    dispose() {
      clearTimeout(returnTimer);
      clearTimeout(timer);
      resize.disconnect();
      reduced.removeEventListener('change', reset);
      cancelAnimationFrame(frame);
      const resources = new Set();
      scene.traverse(item => {
        if (!item.isMesh) return;
        resources.add(item.geometry);
        resources.add(item.material);
        if (item.material.map) resources.add(item.material.map);
        if (item.material.matcap) resources.add(item.material.matcap);
        if (item.isInstancedMesh) resources.add(item);
      });
      resources.forEach(resource => resource.dispose());
      renderer.dispose();
    },
  };
}
