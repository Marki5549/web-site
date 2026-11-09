// 3D-сцена першого екрана: два телефони, між ними потік частинок.
// Біля телефонів потік рівний і світлий (відкритий зміст), у центрі —
// хаотичний і тьмяний (шифротекст): сервер пропускає шум, ключа не має.
import * as THREE from "three";

type Labels = { a: HTMLElement; s: HTMLElement; b: HTMLElement };

const VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPixel;
  uniform float uSpan;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aSeed;
  attribute float aRadius;
  varying float vCipher;
  varying float vAlpha;
  varying float vSeed;

  float hash(float n) { return fract(sin(n) * 43758.5453123); }

  void main() {
    float t = fract(aPhase + uTime * aSpeed);
    // Ступінь «шифрування»: 0 біля телефонів, 1 у середині шляху.
    float c = smoothstep(0.16, 0.34, t) * (1.0 - smoothstep(0.66, 0.84, t));
    vCipher = c;
    vSeed = aSeed;

    float x = mix(-uSpan, uSpan, t);
    float arc = sin(3.14159 * t) * 0.55;
    // Спіраль навколо осі потоку; у шифрованій частині вона розсипається.
    float ang = aSeed * 6.2831 + t * 9.0 + uTime * 0.35;
    float r = aRadius * (0.35 + 0.65 * sin(3.14159 * t)) * (1.0 + c * 1.6);
    vec3 p = vec3(x, arc + cos(ang) * r, sin(ang) * r);

    // Шум: дрібне тремтіння, що змінюється «кадрами», як шифротекст.
    float frame = floor(uTime * 14.0 + aSeed * 50.0);
    vec3 jitter = vec3(hash(frame + aSeed * 13.1), hash(frame + aSeed * 7.7), hash(frame + aSeed * 3.3)) - 0.5;
    p += jitter * c * 0.55;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = mix(2.6, 1.9, c) * (0.6 + hash(aSeed * 91.0) * 0.9);
    gl_PointSize = size * uPixel * (7.0 / -mv.z);
    // Згасання на самих кінцях, щоб частинки «народжувались» у телефонах.
    vAlpha = smoothstep(0.0, 0.05, t) * (1.0 - smoothstep(0.95, 1.0, t));
  }
`;

const FRAG = /* glsl */ `
  varying float vCipher;
  varying float vAlpha;
  varying float vSeed;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    // Відкритий зміст — круглі м'які точки; шифр — квадратні «пікселі».
    float soft = smoothstep(0.5, 0.0, d);
    float square = step(max(abs(uv.x), abs(uv.y)), 0.42);
    float shape = mix(soft, square * 0.75, vCipher);
    vec3 plain = vec3(0.80, 0.90, 0.74);
    vec3 cipher = mix(vec3(0.40, 0.52, 0.42), vec3(0.85, 0.71, 0.42), step(0.86, fract(vSeed * 17.0)));
    vec3 col = mix(plain, cipher, vCipher);
    float a = shape * vAlpha * mix(0.95, 0.8, vCipher);
    if (a < 0.01) discard;
    gl_FragColor = vec4(col, a);
  }
`;

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(225,240,214,1)");
  grd.addColorStop(0.18, "rgba(190,214,176,0.5)");
  grd.addColorStop(0.5, "rgba(168,181,160,0.12)");
  grd.addColorStop(1, "rgba(168,181,160,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export function initHeroScene(canvas: HTMLCanvasElement, labels: Labels | null, opts: { reduced: boolean }) {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    canvas.parentElement?.classList.add("no-webgl");
    return;
  }
  const mobile = innerWidth < 760;
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.6 : 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  const root = new THREE.Group();
  scene.add(root);

  const SPAN = 4.3;

  /* Потік частинок */
  const N = mobile ? 1600 : 3200;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(N * 3);
  const phase = new Float32Array(N);
  const speed = new Float32Array(N);
  const seed = new Float32Array(N);
  const radius = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    phase[i] = Math.random();
    speed[i] = 0.035 + Math.random() * 0.04;
    seed[i] = Math.random();
    radius[i] = Math.pow(Math.random(), 1.6) * 0.42;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
  geo.setAttribute("aSpeed", new THREE.BufferAttribute(speed, 1));
  geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  geo.setAttribute("aRadius", new THREE.BufferAttribute(radius, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);
  const mat = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPixel: { value: renderer.getPixelRatio() }, uSpan: { value: SPAN } },
  });
  root.add(new THREE.Points(geo, mat));

  /* Сервер: каркасна фігура, що повільно обертається */
  const server = new THREE.Group();
  const ico = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1.5, 1.5, 1.5, 2, 2, 2)),
    new THREE.LineBasicMaterial({ color: 0xa9c49a, transparent: true, opacity: 0.28 }),
  );
  const inner = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.42, 0)),
    new THREE.LineBasicMaterial({ color: 0xd9b66c, transparent: true, opacity: 0.45 }),
  );
  const ringGeo = new THREE.RingGeometry(1.32, 1.335, 128);
  const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xa9c49a, transparent: true, opacity: 0.16, side: THREE.DoubleSide }));
  const ring2 = ring.clone();
  ring2.scale.setScalar(1.18);
  (ring2.material as THREE.MeshBasicMaterial) = (ring.material as THREE.MeshBasicMaterial).clone();
  (ring2.material as THREE.MeshBasicMaterial).opacity = 0.07;
  server.add(ico, inner, ring, ring2);
  server.position.y = 0.55;
  root.add(server);

  /* Телефони: світні вузли з кільцями */
  const tex = glowTexture();
  const endpoints: THREE.Group[] = [];
  [-SPAN, SPAN].forEach((x) => {
    const g = new THREE.Group();
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    sprite.scale.setScalar(1.5);
    const r = new THREE.Mesh(new THREE.RingGeometry(0.34, 0.35, 96), new THREE.MeshBasicMaterial({ color: 0xcfdcc3, transparent: true, opacity: 0.5, side: THREE.DoubleSide }));
    const r2 = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.626, 96), new THREE.MeshBasicMaterial({ color: 0xa8b5a0, transparent: true, opacity: 0.16, side: THREE.DoubleSide }));
    g.add(sprite, r, r2);
    g.position.set(x, 0, 0);
    root.add(g);
    endpoints.push(g);
  });

  /* Технічна сітка-підлога */
  const grid = new THREE.GridHelper(40, 40, 0x3a4a3e, 0x1c241f);
  grid.position.y = -2.2;
  (grid.material as THREE.Material).transparent = true;
  (grid.material as THREE.Material).opacity = 0.55;
  root.add(grid);

  /* Пил на тлі */
  const D = mobile ? 500 : 1100;
  const dpos = new Float32Array(D * 3);
  for (let i = 0; i < D; i++) {
    dpos[i * 3] = (Math.random() - 0.5) * 26;
    dpos[i * 3 + 1] = (Math.random() - 0.5) * 14;
    dpos[i * 3 + 2] = -Math.random() * 14 + 2;
  }
  const dgeo = new THREE.BufferGeometry();
  dgeo.setAttribute("position", new THREE.BufferAttribute(dpos, 3));
  const dust = new THREE.Points(
    dgeo,
    new THREE.PointsMaterial({ color: 0x7f9a83, size: 0.022, transparent: true, opacity: 0.55, depthWrite: false, sizeAttenuation: true }),
  );
  scene.add(dust);

  /* Розмір і камера */
  let w = 0, h = 0;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Відстань камери така, щоб обидва телефони вміщались з полями.
    const needW = SPAN * 2 + 1.6;
    const fovRad = (camera.fov * Math.PI) / 180;
    const distForW = needW / 2 / (Math.tan(fovRad / 2) * camera.aspect);
    camera.position.z = Math.max(8.2, distForW);
    camera.updateProjectionMatrix();
  };
  resize();
  addEventListener("resize", resize);

  /* Курсор і прокрутка */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener("pointermove", (e) => {
    mouse.tx = (e.clientX / innerWidth - 0.5) * 2;
    mouse.ty = (e.clientY / innerHeight - 0.5) * 2;
  });
  let scrollK = 0;
  addEventListener("scroll", () => (scrollK = Math.min(1, scrollY / (h || 1))), { passive: true });

  /* Підписи над вузлами */
  const v = new THREE.Vector3();
  const place = (el: HTMLElement, obj: THREE.Object3D, dy: number) => {
    obj.getWorldPosition(v);
    v.y += dy;
    v.project(camera);
    el.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px) translate(-50%, -100%)`;
  };

  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
  const clock = new THREE.Clock();
  let start = performance.now();

  const frame = () => {
    const t = clock.getElapsedTime();
    mat.uniforms.uTime.value = t;
    mouse.x += (mouse.tx - mouse.x) * 0.04;
    mouse.y += (mouse.ty - mouse.y) * 0.04;
    root.rotation.y = mouse.x * 0.16;
    root.rotation.x = mouse.y * 0.08 + scrollK * 0.25;
    root.position.y = 0.2 + scrollK * 1.2;
    camera.position.y = -mouse.y * 0.25;
    camera.lookAt(0, 0.3, 0);
    server.rotation.y = t * 0.18;
    server.rotation.x = t * 0.07;
    inner.rotation.y = -t * 0.5;
    ring.lookAt(camera.position);
    ring2.lookAt(camera.position);
    endpoints.forEach((g, i) => {
      g.children[1].lookAt(camera.position);
      g.children[2].lookAt(camera.position);
      const s = 1 + Math.sin(t * 1.6 + i * 1.7) * 0.06;
      g.children[0].scale.setScalar(1.5 * s);
      g.children[2].scale.setScalar(1 + ((t * 0.35 + i * 0.5) % 1) * 0.6);
      ((g.children[2] as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.22 * (1 - ((t * 0.35 + i * 0.5) % 1));
    });
    dust.rotation.y = t * 0.01;
    canvas.style.opacity = String(Math.min(1, (performance.now() - start) / 1400) * (1 - scrollK * 0.85));
    renderer.render(scene, camera);
    if (labels) {
      place(labels.a, endpoints[0], 0.62);
      place(labels.b, endpoints[1], 0.62);
      place(labels.s, server, 1.55);
    }
  };

  if (opts.reduced) {
    mat.uniforms.uTime.value = 12;
    start = -1e6;
    frame();
    return;
  }
  renderer.setAnimationLoop(() => {
    if (visible && !document.hidden) frame();
  });
}
