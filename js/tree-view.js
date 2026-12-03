import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
import { inorder } from "./bst.js";

const REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)");

export function renderTree(host, root, options = {}) {
  const { currentId = null, pathIds = [], badIds = [], foundId = null, onSelect = null } = options;
  host.classList.add("tree-scroll");
  if (!root) {
    stop(host);
    host.replaceChildren();
    const empty = document.createElement("p");
    empty.className = "rounded-xl border border-dashed border-line px-4 py-8 text-center text-sm text-ink/60";
    empty.textContent = "درخت خالی است.";
    host.append(empty);
    return;
  }

  const placed = [];
  let cursor = 0;
  const walk = (node, depth) => {
    if (!node) return;
    walk(node.left, depth + 1);
    placed.push({ node, x: cursor, depth });
    cursor += 1;
    walk(node.right, depth + 1);
  };
  walk(root, 0);

  const compact = options.compact === true;
  const dx = 1.15;
  const dy = 1.05;
  const radius = 0.36;
  const maxDepth = Math.max(...placed.map((item) => item.depth));
  const pos = new Map(
    placed.map((item) => [item.node.id, new THREE.Vector3((item.x - (cursor - 1) / 2) * dx, -item.depth * dy, 0)]),
  );

  const view = ensureView(host);
  rebuild(view, { placed, pos, radius, pathIds, badIds, currentId, foundId, onSelect, root });
  const levels = maxDepth + 1;
  const cssHeight = Math.min(compact ? 190 : 220, Math.max(compact ? 160 : 180, 96 + levels * (compact ? 18 : 26)));
  view.canvas.style.height = `${cssHeight}px`;
  view.fit();
  view.render();
}

export function formatInorder(root) {
  const keys = inorder(root);
  if (keys.length === 0) return "—";
  return keys.join(" ، ");
}

function stop(host) {
  const view = host._bst3d;
  if (!view) return;
  cancelAnimationFrame(view.loop);
  view.observer.disconnect();
  view.renderer.dispose();
  host._bst3d = null;
}

function ensureView(host) {
  if (host._bst3d) return host._bst3d;
  const canvas = document.createElement("canvas");
  canvas.className = "tree-canvas";
  host.replaceChildren(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);

  const hemi = new THREE.HemisphereLight(0xf4f7ff, 0xc5cedf, 0.85);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff6ea, 2.4);
  key.position.set(-3.1, 6.6, 3.6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 24;
  key.shadow.bias = -0.002;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xd5e4ff, 0.7);
  fill.position.set(4.2, 2.4, 2.2);
  scene.add(fill);

  const ground = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.ShadowMaterial({ opacity: 0.22 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const pivot = new THREE.Group();
  scene.add(pivot);

  const view = {
    host,
    canvas,
    renderer,
    scene,
    camera,
    key,
    ground,
    pivot,
    loop: 0,
    dragging: false,
    reduced: REDUCE.matches,
  };

  const resize = () => {
    const width = Math.max(host.clientWidth, 280);
    const height = canvas.clientHeight || 280;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    view.render();
  };
  view.observer = new ResizeObserver(resize);
  view.observer.observe(host);
  view.fit = () => {
    pivot.updateWorldMatrix(true, true);
    const box = new THREE.Box3().setFromObject(pivot);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const span = Math.max(size.x, size.y, 1);
    const dist = span / (2 * Math.tan((camera.fov * Math.PI) / 360)) * 1.05;
    camera.position.set(center.x, center.y + span * 0.04, center.z + dist);
    camera.lookAt(center);
    camera.near = Math.max(0.05, dist / 40);
    camera.far = dist * 8;
    camera.updateProjectionMatrix();
    const groundRadius = Math.max(size.x, 1.4) * 0.72;
    ground.geometry.dispose();
    ground.geometry = new THREE.CircleGeometry(groundRadius, 48);
    ground.position.set(center.x, box.min.y - 0.35, center.z);
    key.target.position.copy(center);
    key.target.updateWorldMatrix();
    scene.add(key.target);
    const shadow = key.shadow.camera;
    shadow.left = -span;
    shadow.right = span;
    shadow.top = span;
    shadow.bottom = -span;
    shadow.updateProjectionMatrix();
    resize();
  };
  view.render = () => renderer.render(scene, camera);

  let last = { x: 0, y: 0, moved: false };
  canvas.addEventListener("pointerdown", (event) => {
    view.dragging = true;
    last = { x: event.clientX, y: event.clientY, moved: false };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", (event) => {
    if (!view.dragging) return;
    const dx = event.clientX - last.x;
    const dy = event.clientY - last.y;
    if (Math.hypot(dx, dy) > 3) last.moved = true;
    last.x = event.clientX;
    last.y = event.clientY;
    pivot.rotation.y = clamp(pivot.rotation.y + dx * 0.008, -0.7, 0.7);
    pivot.rotation.x = clamp(pivot.rotation.x + dy * 0.005, -0.28, 0.35);
    view.render();
  });
  const endDrag = (event) => {
    if (!view.dragging) return;
    view.dragging = false;
    if (!last.moved && view.onSelect) pick(view, event);
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", () => {
    view.dragging = false;
  });

  const tick = (time) => {
    view.loop = requestAnimationFrame(tick);
    if (view.reduced || view.dragging) return;
    const base = view.baseY ?? 0.28;
    pivot.rotation.y = base + Math.sin(time * 0.00045) * 0.16;
    pivot.rotation.x = 0.1 + Math.sin(time * 0.0003) * 0.04;
    view.render();
  };
  if (!view.reduced) {
    pivot.rotation.y = 0.28;
    pivot.rotation.x = 0.1;
    view.loop = requestAnimationFrame(tick);
  } else {
    pivot.rotation.y = 0.42;
    pivot.rotation.x = 0.14;
  }

  host._bst3d = view;
  return view;
}

function rebuild(view, spec) {
  const { pivot, canvas } = view;
  for (const child of [...pivot.children]) {
    disposeObject(child);
    pivot.remove(child);
  }
  const path = new Set(spec.pathIds);
  const bad = new Set(spec.badIds);
  const content = new THREE.Group();

  const edge = (from, to) => {
    if (!from || !to) return;
    const a = spec.pos.get(from.id);
    const b = spec.pos.get(to.id);
    const hot = path.has(from.id) && path.has(to.id);
    const dir = b.clone().sub(a);
    const n = dir.clone().normalize();
    const start = a.clone().addScaledVector(n, spec.radius * 0.92);
    const end = b.clone().addScaledVector(n, -spec.radius * 0.92);
    const length = Math.max(start.distanceTo(end), 0.05);
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(hot ? 0.07 : 0.055, hot ? 0.07 : 0.055, length, 14),
      new THREE.MeshStandardMaterial({
        color: hot ? "#0071e3" : "#b7bdcc",
        roughness: 0.38,
        metalness: 0.18,
      }),
    );
    mesh.position.copy(start).add(end).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    mesh.castShadow = true;
    content.add(mesh);
  };
  const walkEdges = (node) => {
    if (!node) return;
    if (node.left) edge(node, node.left);
    if (node.right) edge(node, node.right);
    walkEdges(node.left);
    walkEdges(node.right);
  };
  walkEdges(spec.root);

  for (const item of spec.placed) {
    const { node } = item;
    let fill = "#fffdf8";
    let glow = "#1b2430";
    if (bad.has(node.id)) {
      fill = "#ffe4e6";
      glow = "#be123c";
    } else if (spec.foundId === node.id) {
      fill = "#d1fae5";
      glow = "#047857";
    } else if (spec.currentId === node.id) {
      fill = "#fde68a";
      glow = "#b45309";
    } else if (path.has(node.id)) {
      fill = "#e4f2ef";
      glow = "#0e5c55";
    }
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(spec.radius, 36, 24),
      new THREE.MeshPhysicalMaterial({
        color: fill,
        roughness: 0.26,
        metalness: 0.05,
        clearcoat: 0.62,
        clearcoatRoughness: 0.28,
        emissive: glow,
        emissiveIntensity: 0.12,
      }),
    );
    sphere.position.copy(spec.pos.get(node.id));
    sphere.castShadow = true;
    sphere.userData.node = node;
    content.add(sphere);
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: labelTexture(String(node.key)), transparent: true, depthTest: false }),
    );
    sprite.position.copy(sphere.position);
    sprite.position.z += spec.radius * 0.2;
    sprite.scale.set(0.62, 0.62, 1);
    content.add(sprite);
  }

  pivot.add(content);
  view.onSelect = spec.onSelect;
  canvas.style.cursor = spec.onSelect ? "pointer" : "grab";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", `درخت سه‌بعدی با میان‌ترتیب ${inorder(spec.root).join("، ")}`);
  canvas.title = "درخت را بکش تا حجمش دیده شود";
}

function pick(view, event) {
  const rect = view.canvas.getBoundingClientRect();
  const pointer = new THREE.Vector2(
    ((event.clientX - rect.left) / rect.width) * 2 - 1,
    -((event.clientY - rect.top) / rect.height) * 2 + 1,
  );
  const ray = new THREE.Raycaster();
  ray.setFromCamera(pointer, view.camera);
  const hits = ray.intersectObjects(view.pivot.children, true);
  const hit = hits.find((item) => item.object.userData.node);
  if (hit) view.onSelect(hit.object.userData.node);
}

function labelTexture(text) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 256, 256);
  ctx.fillStyle = "#1b2430";
  ctx.font = "700 112px Sahel, Tahoma, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 128, 138);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function disposeObject(object) {
  object.traverse((child) => {
    if (child.geometry) child.geometry.dispose();
    const materials = child.material ? [].concat(child.material) : [];
    for (const material of materials) {
      if (material.map) material.map.dispose();
      material.dispose();
    }
  });
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
