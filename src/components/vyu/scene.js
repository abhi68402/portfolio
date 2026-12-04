// A small three.js hall for the "Try Vyu here" demo. Geometry comes straight from
// Vyu's getLayout() (metres; screen centre-bottom at the origin, audience toward +z),
// so what you see from a seat is the view Vyu scores. Lighter than Vyu's own renderer:
// no post-processing, and it only draws a frame when something changes.
import {
  AmbientLight, BackSide, BoxGeometry, CanvasTexture, Color, DirectionalLight, Euler, Group, InstancedMesh,
  Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, PerspectiveCamera, PlaneGeometry, PointLight,
  Quaternion, Scene, SphereGeometry, SRGBColorSpace, Vector3, WebGLRenderer,
} from "three";
import { TIERS } from "./data.js";
import { crowd, HEAD_TOP, shellOf } from "./layout.js";

const EYE_Z = 0.11; // eyes sit ~11 cm in front of the seat point (layout.js)
const H_FOV = 78; // horizontal field of view, the same on every screen shape

export class Hall {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "low-power" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.scene = new Scene();
    this.scene.background = new Color("#07080d");
    this.camera = new PerspectiveCamera(50, 1, 0.05, 200);
    this.scene.add(new AmbientLight("#8090b0", 0.55));
    const key = new DirectionalLight("#ffffff", 0.5);
    key.position.set(0.3, 1, 0.6);
    this.scene.add(key);
    this.glow = new PointLight("#bcd0ff", 1.2, 0, 0);
    this.scene.add(this.glow);
    this.room = null;
    this.look = { yaw: 0, pitch: 0 }; // drag offsets from "facing the screen"
    this.pose = null; // { pos: Vector3, target: Vector3 }
    this.raf = 0;
    this.resize();
  }

  resize() {
    const w = this.canvas.clientWidth || 1, h = this.canvas.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // keep the horizontal angle fixed so the screen looks the same size on a phone and a laptop
    const v = 2 * Math.atan(Math.tan((H_FOV * Math.PI) / 360) / this.camera.aspect);
    this.camera.fov = Math.min(90, Math.max(38, (v * 180) / Math.PI));
    this.camera.updateProjectionMatrix();
    this.render();
  }

  load(L) {
    if (this.room) { this.scene.remove(this.room); dispose(this.room); }
    this.L = L;
    this.room = buildRoom(L);
    this.scene.add(this.room);
    this.glow.position.set(0, L.screen.midY, 4);
    this.pose = null;
  }

  // Sit in `seat`. Glides there unless `instant`; hides that seat's person so you see past them.
  sit(seat, instant) {
    const L = this.L;
    this.room.userData.markPeople(seat.id);
    const to = {
      pos: new Vector3(seat.x, seat.eyeY, seat.z + EYE_Z),
      // eyes drift toward the middle of the screen, a little low so the rows in front stay in view
      target: new Vector3(seat.x * 0.15, L.screen.midY - L.screen.h * 0.15, 0),
    };
    this.look = { yaw: 0, pitch: 0 };
    const from = this.pose;
    if (instant || !from) { this.pose = to; this.render(); return; }
    const t0 = performance.now(), dur = 900;
    cancelAnimationFrame(this.raf);
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      // arc up over the rows while gliding
      const lift = Math.sin(Math.PI * e) * Math.min(4, from.pos.distanceTo(to.pos) * 0.25);
      this.pose = {
        pos: from.pos.clone().lerp(to.pos, e).add(new Vector3(0, lift, 0)),
        target: from.target.clone().lerp(to.target, e),
      };
      this.render();
      if (k < 1) this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }

  drag(dx, dy) {
    const lim = (v, a) => Math.max(-a, Math.min(a, v));
    this.look.yaw = lim(this.look.yaw - dx * 0.005, 1.2);
    this.look.pitch = lim(this.look.pitch - dy * 0.004, 0.6);
    this.render();
  }

  render() {
    if (!this.pose) return;
    const { pos, target } = this.pose;
    this.camera.position.copy(pos);
    this.camera.lookAt(target);
    if (this.look.yaw || this.look.pitch) {
      const q = new Quaternion().setFromEuler(new Euler(this.look.pitch, this.look.yaw, 0, "YXZ"));
      this.camera.quaternion.multiply(q);
    }
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    if (this.room) dispose(this.room);
    this.renderer.dispose();
  }
}

function dispose(obj) {
  obj.traverse((o) => {
    o.geometry?.dispose();
    const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    mats.forEach((m) => { m.map?.dispose(); m.dispose(); });
  });
}

const box = new BoxGeometry(1, 1, 1);

function buildRoom(L) {
  const g = new Group();
  const { screen, room, rows, sections } = L;
  const dark = (c) => new MeshLambertMaterial({ color: c });

  // walls, floor and ceiling: one box seen from inside
  const shell = new Mesh(box.clone(), new MeshLambertMaterial({ color: "#1a1d29", side: BackSide }));
  shell.scale.set(room.halfW * 2, room.height + 0.2, room.backZ + 1.5);
  shell.position.set(0, room.height / 2 - 0.1, room.backZ / 2 - 0.75);
  g.add(shell);

  // the screen: a bright still with a subtitle line along the bottom (the first thing heads block)
  const scr = new Mesh(new PlaneGeometry(screen.w, screen.h), new MeshBasicMaterial({ map: screenTexture(L), toneMapped: false }));
  scr.position.set(0, screen.midY, 0.02);
  g.add(scr);
  const frame = new Mesh(box.clone(), new MeshBasicMaterial({ color: "#000000" }));
  frame.scale.set(screen.w + 0.6, screen.h + 0.6, 0.05);
  frame.position.set(0, screen.midY, -0.02);
  g.add(frame);

  // stepped floor under each row, and the slab under each balcony
  const step = dark("#262a38");
  rows.forEach((r) => {
    const sec = sections[r.section];
    const base = sec.balcony ? sec.baseY - 0.35 : -0.05;
    const h = r.floorY - base;
    if (h <= 0.01) return;
    const m = new Mesh(box, step);
    m.scale.set(r.halfW * 2 + 1.2, h, r.pitch + 0.02);
    m.position.set(0, base + h / 2, r.z);
    g.add(m);
  });
  sections.filter((s) => s.balcony).forEach((s) => {
    const parapet = new Mesh(box, dark("#3a2a2e"));
    const w = Math.max(...s.rows.map((r) => r.halfW)) * 2 + 1.2;
    parapet.scale.set(w, 1.25, 0.24);
    parapet.position.set(0, s.baseY - 0.35 + 0.62, s.startZ - 0.15);
    g.add(parapet);
  });

  // seats (backrest + cushion) and a full-house crowd, instanced
  const seats = L.seats;
  const taken = crowd(L);
  const backs = new InstancedMesh(box, new MeshLambertMaterial(), seats.length);
  const cush = new InstancedMesh(box, new MeshLambertMaterial(), seats.length);
  const m4 = new Matrix4(), q = new Quaternion(), e = new Euler(), p = new Vector3(), s = new Vector3();
  seats.forEach((seat, i) => {
    const sh = shellOf(seat.tier);
    const [cy, cz, h, d, tilt] = sh.back;
    const col = new Color(TIERS[seat.tier].color);
    e.set(-tilt, 0, 0); q.setFromEuler(e);
    m4.compose(p.set(seat.x, seat.floorY + cy, seat.z + cz), q, s.set(seat.sw * 0.88, h, d));
    backs.setMatrixAt(i, m4); backs.setColorAt(i, col);
    q.identity();
    m4.compose(p.set(seat.x, seat.floorY + 0.42, seat.z + cz - 0.28), q, s.set(seat.sw * 0.88, 0.14, 0.5));
    cush.setMatrixAt(i, m4); cush.setColorAt(i, col.clone().multiplyScalar(0.8));
  });
  g.add(backs, cush);

  const people = seats.filter((x) => taken.has(x.id));
  const heads = new InstancedMesh(new SphereGeometry(1, 14, 10), new MeshLambertMaterial({ color: "#2b2420" }), people.length);
  const bodies = new InstancedMesh(box, new MeshLambertMaterial({ color: "#3b4152" }), people.length);
  const index = new Map();
  people.forEach((x, i) => {
    const eye = x.floorY + TIERS[x.tier].eye;
    // crown of the head HEAD_TOP above the eyes, as in Vyu's sightline maths
    m4.compose(p.set(x.x, eye + HEAD_TOP - 0.11, x.z + 0.17), q.identity(), s.set(0.1, 0.12, 0.11));
    heads.setMatrixAt(i, m4);
    m4.compose(p.set(x.x, eye - 0.42, x.z + 0.2), q, s.set(0.4, 0.62, 0.24));
    bodies.setMatrixAt(i, m4);
    index.set(x.id, i);
  });
  g.add(heads, bodies);
  // hide the person in your own seat (instances can't be toggled, so shrink theirs to nothing)
  let hidden = null;
  g.userData.markPeople = (id) => {
    const zero = new Matrix4().makeScale(0, 0, 0);
    if (hidden) { heads.setMatrixAt(hidden.i, hidden.h); bodies.setMatrixAt(hidden.i, hidden.b); }
    hidden = null;
    const i = index.get(id);
    if (i != null) {
      const h = new Matrix4(), b = new Matrix4();
      heads.getMatrixAt(i, h); bodies.getMatrixAt(i, b);
      hidden = { i, h, b };
      heads.setMatrixAt(i, zero); bodies.setMatrixAt(i, zero);
    }
    heads.instanceMatrix.needsUpdate = true;
    bodies.instanceMatrix.needsUpdate = true;
  };
  return g;
}

// A still frame: dusk over a skyline, with a subtitle line where subtitles sit.
function screenTexture(L) {
  const { w, h } = L.screen;
  const W = 1024, H = Math.round((1024 * h) / w);
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d");
  const sky = x.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#1d3b8f"); sky.addColorStop(0.55, "#e8845c"); sky.addColorStop(1, "#f6c768");
  x.fillStyle = sky; x.fillRect(0, 0, W, H);
  x.fillStyle = "#fff3c4"; x.beginPath(); x.arc(W * 0.68, H * 0.62, H * 0.12, 0, Math.PI * 2); x.fill();
  // skyline silhouette (deterministic)
  x.fillStyle = "#1a1530";
  let bx = 0, k = 7;
  while (bx < W) {
    k = (k * 9301 + 49297) % 233280;
    const bw = 30 + (k % 70), bh = H * (0.12 + (k % 100) / 380);
    x.fillRect(bx, H - bh, bw - 4, bh);
    bx += bw;
  }
  // Charminar-ish towers in the middle
  x.fillRect(W * 0.44, H * 0.48, W * 0.12, H * 0.52);
  [0.44, 0.545].forEach((f) => x.fillRect(W * f, H * 0.3, W * 0.015, H * 0.25));
  x.fillStyle = "rgba(0,0,0,0.55)";
  const fs = Math.max(14, Math.round(H * 0.055));
  x.font = `600 ${fs}px system-ui, sans-serif`;
  x.textAlign = "center";
  const sub = "Subtitles sit down here. Can you read them?";
  const tw = x.measureText(sub).width;
  x.fillRect(W / 2 - tw / 2 - 12, H - fs * 2.1, tw + 24, fs * 1.5);
  x.fillStyle = "#ffffff";
  x.fillText(sub, W / 2, H - fs * 0.95);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}
