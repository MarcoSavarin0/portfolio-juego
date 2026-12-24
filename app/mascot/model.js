import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { box, enamel, group, mesh, shadow, shell, steel, texture, tube } from './shapes';
import { display } from './display';

function computer(scene, desk, colors) {
  const { cream, beige, trim, dark, orange } = colors;
  const body = group(scene, .18, 0, -.35);
  shadow(desk, body.position.x + .08, body.position.z - .15, 3.6, 2.82, 18, .45);
  shadow(desk, body.position.x, body.position.z - .24, 3.12, 2.3, 12, .7);
  box(body, trim, 3.15, .24, 2.25, .08, 0, .14, -.33);
  box(body, beige, 3.29, .19, 2.32, .065, 0, .225, -.33);

  // Back casing, seam, and the moulded front panel.
  box(body, beige, 3.48, 3.46, 2.03, .26, 0, 1.98, -.67);
  box(body, trim, 3.444, 3.427, .22, .1, 0, 1.98, .2);
  box(body, cream, 3.52, 3.5, .74, .19, 0, 1.98, .525);

  const bezel = shell([
    [3.31, 2.64, .44, .884], [3.26, 2.59, .425, .968], [3.19, 2.52, .4, .998],
    [3.13, 2.45, .375, 1.003], [2.94, 2.26, .355, .966], [2.86, 2.18, .34, .942],
  ], false);
  mesh(body, bezel, enamel(0xe4cfb2), 0, 2.36, 0);
  mesh(body, shell([[2.9, 2.22, .36, 0], [2.82, 2.14, .34, .078],
    [2.72, 2.04, .315, .081]], false), dark, 0, 2.36, .934);
  const screen = display(body);

  // Horizontal disk slot and orange inset power key.
  box(body, trim, 1.52, .245, .05, .022, .72, .735, .902);
  box(body, dark, 1.4, .127, .055, .027, .717, .744, .918);
  box(body, beige, .195, .234, .11, .03, 1.155, .72, .956);
  box(body, dark, .31, .31, .045, .022, -1.265, .73, .91);
  box(body, orange, .215, .214, .085, .035, -1.265, .73, .954);
  box(body, new THREE.MeshBasicMaterial({color: 0xffdf9b}), .067, .064, .01, 0, -1.277, .746, 1);
  for (let i = 0; i < 5; i++) {
    box(body, trim, .049, .167, .018, .009, -.96 + i * .091, .73, .896);
  }
  for (let i = 0; i < 6; i++) {
    box(body, dark, .028, .08, 1.21, .014, 1.74, .78 + i * .175, -.69);
    box(body, beige, .034, .025, 1.21, .012, 1.745, .725 + i * .175, -.69);
    box(body, trim, 1.94, .03, .082, .015, 0, 3.708, -.41 - i * .15);
  }
  return screen;
}

function mate(scene) {
  const cup = group(scene, -2.22, 0, .92);
  shadow(cup, .05, -.04, 1.26, 1.16, 80, .49);
  shadow(cup, 0, 0, .82, .82, 80, .7);
  const metal = steel();
  const brown = enamel(0x9e411e, .49);
  const tan = enamel(0xf2c28a);
  const leather = [[.01,.02],[.33,.02],[.43,.065],[.54,.21],[.61,.46],[.58,.69],[.45,.92],[.451,1.01],[.535,1.10]];
  const outline = new THREE.SplineCurve(leather.map(p => new THREE.Vector2(...p)));
  mesh(cup, new THREE.LatheGeometry(outline.getPoints(60), 64), brown);
  function ring(material, radius, thickness, y) {
    mesh(cup, new THREE.TorusGeometry(radius, thickness, 10, 64), material, 0, y, 0).rotation.x = Math.PI / 2;
  }
  ring(brown, .37, .048, .06);
  ring(metal, .503, .052, 1.074);
  ring(metal, .548, .052, 1.179);
  mesh(cup, new THREE.CylinderGeometry(.58, .535, .135, 64), metal, 0, 1.12, 0);
  ring(metal, .567, .012, 1.117);

  // Cross stitches follow the curve of the leather.
  const stitches = group(cup, 0, 0, 0);
  stitches.rotation.y = -.12;
  for (let n = 0; n < 5; n++) {
    const v = .36 + .105 * n;
    const point = outline.getPoint(v);
    const slope = outline.getTangent(v);
    for (const side of [-1,1]) {
      const thread = box(stitches, tan, .165, .033, .034, .015, 0, point.y, point.x + .009);
      thread.rotation.x = Math.atan2(slope.x, slope.y);
      thread.rotation.z = side * .58;
    }
  }

  const leaves = enamel(0x79762b);
  mesh(cup, new THREE.CylinderGeometry(.5,.49,.055,48), leaves, 0, 1.195, 0);
  const yerba = new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1), enamel(0xffffff), 520);
  const chip = new THREE.Object3D();
  const greens = [0x6c6914,0xa0982b,0xbaba42,0x54520a,0x797625,0x54570e,0xc7ac53].map(hex => new THREE.Color(hex));
  const random = THREE.MathUtils.seededRandom;
  random(324);
  for (let i = 0; i < yerba.count; i++) {
    const radius = .49 * Math.sqrt(random()), angle = random() * Math.PI * 2;
    chip.position.set(Math.cos(angle) * radius, 1.22 + .06 * random() + (.48 - radius) * .1, Math.sin(angle) * radius);
    chip.rotation.set(random(), angle, random());
    chip.scale.set(.024 + random() * .052,.025,.04);
    chip.updateMatrix();
    yerba.setMatrixAt(i,chip.matrix);
    yerba.setColorAt(i,greens[i % greens.length]);
  }
  cup.add(yerba);
  tube(cup, metal, [[-.02,1.21,0],[-.19,1.82,0],[-.29,2.14,0],[-.37,2.23,0],[-.61,2.38,.04]],.047);
  const tip = box(cup, metal, .31,.062,.138,.03,-.56,2.35,.04);
  tip.rotation.z = -.54;
  for (let i = 0; i < 3; i++) {
    const band = mesh(cup, new THREE.CylinderGeometry(.07,.07,.045,20), i === 1 ? tan : metal,
      -.244 - i * .016, 1.995 + i * .05, 0);
    band.rotation.z = .3;
  }
  return cup;
}

function keyboard(scene, colors) {
  const { cream, beige, trim, dark, orange } = colors;
  const base = group(scene, -.05, .15, 1.89);
  shadow(scene, -.05, 1.89, 3.99, 1.46, 12, .67);
  base.rotation.x = .075;
  box(base, beige, 4.03, .185, 1.53, .088, 0, 0, 0);
  box(base, cream, 4.04, .116, 1.53, .057, 0, .065, 0);
  box(base, dark, 3.87, .04, 1.33, .018, 0,.12,0);

  const rows = [
    ['ESC','1','2','3','4','5','6','7','8','9','0','-','+','DEL'],
    ['TAB',...'QWERTYUIOP','[',']'],
    ['CAPS',...'ASDFGHJKL',';','ENTER'],
    ['SHIFT',...'ZXCVBNM',',','.','/','↑'],
    ['CTRL','ALT','CMD','SPACE','ALT','←','↓','→'],
  ];
  const sizes = { DEL: 1.5, TAB: 1.65, CAPS: 1.8, ENTER: 2.1, SHIFT: 2.25, CTRL: 1.4, ALT: 1.35, CMD: 1.4, SPACE: 5.4 };
  const letters = [];
  const keys = new THREE.InstancedMesh(new RoundedBoxGeometry(.237,.157,.221,2,.033), enamel(0xffffff), rows.flat().length);
  const key = new THREE.Object3D();
  const atlas = texture(1280, 440, (ctx,w,h) => {
    ctx.fillStyle = '#483f34';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    rows.forEach((row,i) => {
      const sum = row.reduce((n,name) => n + (sizes[name] || 1), 0);
      let left = 0;
      for (const name of row) {
        const units = sizes[name] || 1;
        const center = (left + units / 2) / sum;
        key.position.set((center - .5) * 3.84, .203, (i-2) * .257);
        key.scale.x = (units * 3.84 / sum - .025) / .237;
        key.updateMatrix();
        const n = letters.length;
        keys.setMatrixAt(n, key.matrix);
        const accent = name === 'ESC' || name === 'ENTER';
        keys.setColorAt(n, (accent ? orange : name.length > 1 && name !== 'SPACE' ? trim : cream).color);
        ctx.font = 'bold ' + (name.length > 1 ? 19 : 27) + 'px monospace';
        if (name !== 'SPACE') ctx.fillText(name, center * w, (i+.5) * h/5);
        letters.push(name);
        left += units;
      }
    });
  });
  atlas.anisotropy = 4;
  base.add(keys);
  const legends = mesh(base, new THREE.PlaneGeometry(3.84,1.285), new THREE.MeshBasicMaterial({
    map: atlas, transparent: true, depthWrite: false,
  }), 0,.283,0);
  legends.rotation.x = -Math.PI / 2;
  return { keys, letters };
}

function mouse(scene, { cream, beige, dark }) {
  const part = group(scene, 2.63, 0, 1.72);
  part.rotation.y = -.2;
  shadow(part, 0, 0, .87,1.18,44,.63);
  box(part, beige,.826,.21,1.13,.105,0,.119,0);
  box(part, dark,.802,.044,1.097,.022,0,.205,0);
  box(part, cream,.836,.27,1.15,.131,0,.34,0);
  box(part, dark,.594,.036,.403,.017,0,.466,-.235);
  box(part, beige,.544,.072,.357,.034,0,.495,-.235);
  tube(scene, dark, [[2.73,.26,1.26],[2.8,.092,.775],[3.18,.05,.47],[3.2,.05,-.32],[2.68,.05,-.81],[1.56,.065,-.94]], .039);
  tube(scene, dark, [[-.36,.2,1.31],[-.47,.07,.96],[-.79,.075,.74],[-.94,.054,.46],[-.86,.07,.1]],.038);
}

export function buildModel(scene) {
  const colors = {
    cream: enamel(0xffedce), beige: enamel(0xe0c7a6), trim: enamel(0xb4a084),
    dark: enamel(0x392e29), orange: enamel(0xff6408),
  };
  const desk = group(scene, 0, 0, 0);
  const screen = computer(scene, desk, colors);
  const cup = mate(desk);
  mouse(desk, colors);
  return { screen, desk, cup, ...keyboard(desk, colors) };
}
