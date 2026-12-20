import { useEffect, useRef, useState } from "react";
import type { GameId } from "./story";

type GameProps = { onDone: (score: number) => void };
const W = 600, H = 400;

// Shared canvas + loop. draw() gets the 2D context and seconds since start.
function useLoop(draw: (ctx: CanvasRenderingContext2D, t: number, dt: number) => void, running: boolean) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useEffect(() => {
    const cv = ref.current!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext("2d")!;
    ctx.scale(dpr, dpr);
    let raf = 0, start = performance.now(), last = start;
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      drawRef.current(ctx, (now - start) / 1000, dt);
      if (running) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);
  return ref;
}

const font = (px: number, f = "Kalam") => `${px}px ${f}, cursive`;

function grain(ctx: CanvasRenderingContext2D, seed: number, alpha = 0.06) {
  ctx.fillStyle = `rgba(60,40,20,${alpha})`;
  for (let i = 0; i < 260; i++) {
    const x = (Math.sin(i * 12.9898 + seed) * 43758.5453) % 1, y = (Math.sin(i * 78.233 + seed) * 12345.678) % 1;
    ctx.fillRect(Math.abs(x) * W, Math.abs(y) * H, 2, 2);
  }
}

function banner(ctx: CanvasRenderingContext2D, text: string, sub?: string) {
  ctx.fillStyle = "rgba(43,33,26,.78)";
  ctx.fillRect(0, H / 2 - 54, W, sub ? 110 : 80);
  ctx.fillStyle = "#f6ecd6"; ctx.textAlign = "center";
  ctx.font = font(40, "Rozha One"); ctx.fillText(text, W / 2, H / 2 + 2);
  if (sub) { ctx.font = font(22); ctx.fillText(sub, W / 2, H / 2 + 40); }
  ctx.textAlign = "left";
}

/* ---------------- Gully cricket ---------------- */
function Cricket({ onDone }: GameProps) {
  const s = useRef({ ball: 0, runs: 0, t0: 0.8, speed: 1.4, swung: -1, msg: "", msgT: 0, over: false, out: false, swingT: -9 });
  const [over, setOver] = useState(false);
  const ref = useLoop((ctx, t) => {
    const g = s.current;
    // backdrop: lane, walls, washing line
    ctx.fillStyle = "#f0b46a"; ctx.fillRect(0, 0, W, 170);
    ctx.fillStyle = "#d8b58a"; ctx.fillRect(0, 30, 150, 160);
    ctx.fillStyle = "#c98f6a"; ctx.fillRect(450, 10, 150, 180);
    ctx.fillStyle = "#2f6f6a"; ctx.fillRect(480, 60, 40, 46);
    ctx.fillStyle = "#c9a06b"; ctx.beginPath(); ctx.moveTo(150, 170); ctx.lineTo(450, 170); ctx.lineTo(600, 400); ctx.lineTo(0, 400); ctx.fill();
    ctx.strokeStyle = "#2b211a"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(150, 60); ctx.quadraticCurveTo(300, 100, 450, 50); ctx.stroke();
    ["#b8352d", "#3d5d8a", "#d9a23a"].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(220 + i * 60, 76 + (i % 2) * 6, 18, 24); });
    // bowler
    ctx.fillStyle = "#7a4a2a"; ctx.fillRect(292, 150, 16, 30); ctx.beginPath(); ctx.arc(300, 144, 8, 0, 7); ctx.fill();
    // brick stumps
    ctx.fillStyle = "#b5532a"; [270, 292, 314].forEach((x) => ctx.fillRect(x, 330, 18, 50));
    // ball
    const bt = (t - g.t0) * g.speed; // 0 = release, 1 = at bat
    if (!g.over && bt >= 0 && bt < 1.25 && g.swung < 0) {
      const y = 170 + bt * 180, x = 300 + Math.sin(g.ball * 1.7) * 30 * bt, r = 4 + bt * 9;
      ctx.fillStyle = "#cfd64b"; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      ctx.strokeStyle = "#eee"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); ctx.stroke();
    }
    if (!g.over && g.swung < 0 && bt >= 1.25) result("Dot ball", 0); // missed it entirely
    // bat
    const swing = Math.min(1, (t - g.swingT) * 6);
    ctx.save(); ctx.translate(250, 360); ctx.rotate(-1.1 + (swing < 1 ? swing * 1.8 : 0));
    ctx.fillStyle = "#e3c38b"; ctx.fillRect(-12, -110, 26, 100); ctx.fillStyle = "#7a4a2a"; ctx.fillRect(-5, -10, 12, 40);
    ctx.restore();
    // scoreboard (chalk on wall)
    ctx.fillStyle = "#2b211a"; ctx.font = font(24);
    ctx.fillText(`Run: ${g.runs}`, 20, 28); ctx.fillText(`Ball: ${Math.min(g.ball + 1, 6)}/6`, 480, 28);
    if (g.msg && t - g.msgT < 1.1 && !g.over) banner(ctx, g.msg);
    if (g.over) banner(ctx, g.out ? `Out! ${g.runs} run` : `${g.runs} run!`, g.runs >= 12 ? "Mohalle ka hero" : "Kal phir khelenge");
    grain(ctx, 1);

    function result(msg: string, runs: number, out = false) {
      g.runs += runs; g.msg = msg; g.msgT = t; g.ball++;
      g.swung = -1; g.t0 = t + 1.2; g.speed = 1.1 + Math.random() * 0.8;
      if (out || g.ball >= 6) { g.over = true; g.out = out; setTimeout(() => setOver(true), 900); }
    }
    (s.current as any).result = result;
    (s.current as any).now = t;
  }, !over);

  const tap = () => {
    const g = s.current as any;
    if (g.over || g.swung >= 0) return;
    const t = g.now, bt = (t - g.t0) * g.speed;
    if (bt < 0.4) return; // ball not bowled yet
    g.swingT = t; g.swung = t;
    const d = Math.abs(bt - 1);
    if (d < 0.05) g.result("CHHAKKA! 6", 6);
    else if (d < 0.1) g.result("Chauka! 4", 4);
    else if (d < 0.16) g.result("Do run", 2);
    else if (d < 0.24) g.result("Ek run", 1);
    else if (Math.random() < 0.5) g.result("Deewar pe lagi, out!", 0, true);
    else g.result("Miss!", 0);
  };
  return <GameShell canvas={<canvas ref={ref} onPointerDown={tap} className="game-canvas" />} done={over} onDone={() => onDone(s.current.runs)} hint="Ball bat ke paas aaye tab TAP" />;
}

/* ---------------- Kite fight (pench) ---------------- */
function Kite({ onDone }: GameProps) {
  const s = useRef({ hold: false, tension: 0.5, cut: 0, state: "play" as "play" | "won" | "snap" | "fall", low: 0, gust: 0 });
  const [over, setOver] = useState(false);
  const ref = useLoop((ctx, t, dt) => {
    const g = s.current;
    if (g.state === "play") {
      g.gust = Math.sin(t * 1.3) * 0.18 + Math.sin(t * 3.7) * 0.08;
      g.tension += (g.hold ? 0.32 : -0.38) * dt + g.gust * dt;
      g.tension = Math.max(0, Math.min(1, g.tension));
      const inZone = g.tension > 0.38 && g.tension < 0.7;
      if (inZone) g.cut += dt * 0.12;
      g.low = g.tension < 0.12 ? g.low + dt : 0;
      if (g.cut >= 1) { g.state = "won"; setTimeout(() => setOver(true), 1200); }
      else if (g.tension > 0.92) { g.state = "snap"; setTimeout(() => setOver(true), 1200); }
      else if (g.low > 1.6) { g.state = "fall"; setTimeout(() => setOver(true), 1200); }
    }
    // sky
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, "#a9cdd3"); sky.addColorStop(1, "#e9dcb5");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#f4e3a8"; ctx.beginPath(); ctx.arc(80, 70, 34, 0, 7); ctx.fill();
    for (let i = 0; i < 5; i++) { // far kites
      const x = (i * 140 + t * 8) % W, y = 60 + (i % 3) * 40 + Math.sin(t + i) * 6;
      ctx.fillStyle = ["#d9a23a", "#5d7f3a", "#3d5d8a", "#d97a7a", "#7a4a2a"][i];
      diamond(ctx, x, y, 8);
    }
    // rooftops
    ctx.fillStyle = "#c7b08a"; ctx.fillRect(0, 330, W, 70);
    ctx.fillStyle = "#5b6b75"; ctx.fillRect(20, 290, 60, 50); ctx.fillRect(500, 300, 70, 40);
    // my kite and opponent
    const myY = 200 - (g.tension - 0.5) * 120 + Math.sin(t * 2) * 6 + (g.state === "fall" ? (t % 10) * 60 : 0);
    const myX = 330 + Math.sin(t * 1.1) * 18;
    const opX = g.state === "won" ? 380 + (t % 10) * 40 : 400 + Math.sin(t * 0.9) * 20;
    const opY = g.state === "won" ? 150 + (t % 10) * 50 : 150 + Math.cos(t * 1.4) * 14;
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5;
    if (g.state !== "snap") line(ctx, myX, myY + 22, 200, 340);
    line(ctx, opX, opY + 22, 600, 260);
    ctx.fillStyle = "#b8352d"; diamond(ctx, opX, opY, 22);
    ctx.fillStyle = "#3d5d8a"; if (g.state !== "snap") diamond(ctx, myX, myY, 26);
    // charkhi hands
    ctx.fillStyle = "#e6c35a"; ctx.fillRect(176, 330, 48, 34);
    // tension meter
    const mx = 34, my = 130, mh = 190;
    ctx.fillStyle = "rgba(43,33,26,.6)"; ctx.fillRect(mx, my, 22, mh);
    ctx.fillStyle = "#5d7f3a"; ctx.fillRect(mx, my + mh * (1 - 0.7), 22, mh * 0.32);
    ctx.fillStyle = "#b8352d"; ctx.fillRect(mx, my, 22, mh * 0.08);
    ctx.fillStyle = "#f6ecd6"; ctx.fillRect(mx - 4, my + mh * (1 - g.tension) - 3, 30, 6);
    ctx.fillStyle = "#2b211a"; ctx.font = font(20); ctx.fillText("Khinchaav", 14, my - 12);
    // cut progress
    ctx.fillStyle = "rgba(43,33,26,.6)"; ctx.fillRect(400, 20, 180, 16);
    ctx.fillStyle = "#d9a23a"; ctx.fillRect(400, 20, 180 * Math.min(1, g.cut), 16);
    ctx.fillStyle = "#2b211a"; ctx.fillText("Pench", 340, 34);
    if (g.state === "won") banner(ctx, "KAATA!", "Laal patang gayi");
    if (g.state === "snap") banner(ctx, "Dhaaga toota!", "Zyada kheench diya");
    if (g.state === "fall") banner(ctx, "Patang giri!", "Dheel zyada ho gayi");
    grain(ctx, 2, 0.04);
  }, !over);
  const set = (v: boolean) => () => { s.current.hold = v; };
  return (
    <GameShell
      canvas={<canvas ref={ref} className="game-canvas" onPointerDown={set(true)} onPointerUp={set(false)} onPointerLeave={set(false)} onPointerCancel={set(false)} />}
      done={over} onDone={() => onDone(s.current.state === "won" ? 1 : 0)} hint="Dabaa ke rakho = kheencho, chhodo = dheel"
    />
  );
}
const diamond = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number) => {
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r * 0.85, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r * 0.85, y); ctx.closePath(); ctx.fill();
};
const line = (ctx: CanvasRenderingContext2D, a: number, b: number, c: number, d: number) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2, (b + d) / 2 + 40, c, d); ctx.stroke(); };

/* ---------------- Antenna fix ---------------- */
function Antenna({ onDone }: GameProps) {
  const s = useRef({ angle: 20, target: 60 + Math.random() * 90, clear: 0, held: 0, done: false, won: false, dragX: -1 });
  const [over, setOver] = useState(false);
  const ref = useLoop((ctx, t, dt) => {
    const g = s.current;
    const clarity = Math.max(0, 1 - Math.abs(g.angle - g.target) / 45);
    if (!g.done) {
      g.held = clarity > 0.9 ? g.held + dt : 0;
      if (g.held > 1.4) { g.done = true; g.won = true; setTimeout(() => setOver(true), 1300); }
      else if (t > 30) { g.done = true; setTimeout(() => setOver(true), 1300); }
    }
    ctx.fillStyle = "#e6d5b2"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#8e5a35"; ctx.fillRect(0, 330, W, 70);
    // TV
    ctx.fillStyle = "#5b4330"; round(ctx, 150, 90, 300, 230, 18);
    const sx = 178, sy = 114, sw = 200, sh = 170;
    // picture: a painted test card / Sunday morning frame
    const bars = ["#d8d8d8", "#d9c13a", "#4aa3a3", "#4f9a4a", "#a04a9a", "#b8352d", "#3d4d8a"];
    bars.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(sx + (i * sw) / 7, sy, sw / 7 + 1, sh * 0.7); });
    ctx.fillStyle = "#222"; ctx.fillRect(sx, sy + sh * 0.7, sw, sh * 0.3);
    ctx.fillStyle = "#f6ecd6"; ctx.font = font(22, "Rozha One"); ctx.fillText("Ravivaar Vishesh", sx + 18, sy + sh * 0.9);
    // static
    const noise = 1 - clarity;
    for (let i = 0; i < 1400 * noise; i++) {
      const v = Math.random() * 255;
      ctx.fillStyle = `rgba(${v},${v},${v},${0.35 + noise * 0.6})`;
      ctx.fillRect(sx + Math.random() * sw, sy + Math.random() * sh, 3, 2);
    }
    if (noise > 0.3) { ctx.fillStyle = `rgba(255,255,255,${noise * 0.15})`; ctx.fillRect(sx, sy + ((t * 120) % sh), sw, 10); }
    ctx.fillStyle = "#2b211a"; [130, 170].forEach((y) => { ctx.beginPath(); ctx.arc(412, y, 11, 0, 7); ctx.fill(); });
    // antenna on roof (top left), rotates with angle
    ctx.save(); ctx.translate(520, 120); ctx.rotate(((g.angle - 90) * Math.PI) / 180);
    ctx.strokeStyle = "#6f7478"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(50, 0); ctx.moveTo(-36, -16); ctx.lineTo(36, -16); ctx.moveTo(-24, -32); ctx.lineTo(24, -32); ctx.moveTo(0, 10); ctx.lineTo(0, -40); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = "#6f7478"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(520, 130); ctx.lineTo(520, 260); ctx.stroke();
    // dial
    ctx.fillStyle = "rgba(43,33,26,.65)"; ctx.fillRect(60, 352, 480, 30);
    ctx.fillStyle = "#d9a23a"; ctx.beginPath(); ctx.arc(60 + (g.angle / 180) * 480, 367, 16, 0, 7); ctx.fill();
    ctx.fillStyle = "#2b211a"; ctx.font = font(22);
    ctx.fillText(clarity > 0.9 ? "Aaya! Ab hilana mat!" : clarity > 0.5 ? "Thoda aur..." : "Papa: \"Aaya kya?\"", 20, 40);
    ctx.fillText(`${Math.max(0, Math.ceil(30 - t))}s`, 540, 40);
    if (g.done) banner(ctx, g.won ? "Tasveer aa gayi!" : "Jhilmil hi sahi", g.won ? "Poora parivaar khush" : "Sunday phir bhi mast");
    grain(ctx, 3, 0.05);
  }, !over);
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.buttons === 0 && e.pointerType === "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W;
    s.current.angle = Math.max(0, Math.min(180, ((x - 60) / 480) * 180));
  };
  return <GameShell canvas={<canvas ref={ref} className="game-canvas" onPointerDown={move} onPointerMove={move} style={{ touchAction: "none" }} />} done={over} onDone={() => onDone(s.current.won ? 1 : 0)} hint="Ungli left-right ghisao, antenna ghoomega" />;
}
const round = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); };

/* ---------------- Cassette rewind ---------------- */
function Cassette({ onDone }: GameProps) {
  const s = useRef({ wound: 0, last: null as null | number, done: false, won: false, spin: 0 });
  const [over, setOver] = useState(false);
  const NEED = Math.PI * 2 * 7; // seven turns
  const ref = useLoop((ctx, t) => {
    const g = s.current;
    if (!g.done && g.wound >= NEED) { g.done = true; g.won = true; setTimeout(() => setOver(true), 1300); }
    if (!g.done && t > 35) { g.done = true; setTimeout(() => setOver(true), 1300); }
    ctx.fillStyle = "#c98f5a"; ctx.fillRect(0, 0, W, H);
    const p = Math.min(1, g.wound / NEED);
    // loose tape loop
    ctx.strokeStyle = "#4a2e18"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(240, 290); ctx.bezierCurveTo(200 - (1 - p) * 120, 330 + (1 - p) * 70, 420 + (1 - p) * 120, 330 + (1 - p) * 70, 360, 290); ctx.stroke();
    // cassette
    ctx.fillStyle = "#2f2f33"; round(ctx, 150, 90, 300, 200, 14);
    ctx.fillStyle = "#f2e6c6"; ctx.fillRect(170, 108, 260, 80);
    ctx.fillStyle = "#b8352d"; ctx.font = font(24); ctx.fillText("Mama ke gaane — A", 186, 150);
    ctx.fillStyle = "#1c1c1f"; round(ctx, 220, 200, 160, 52, 26);
    [252, 348].forEach((x, i) => {
      ctx.save(); ctx.translate(x, 226); ctx.rotate(g.spin * (i ? 1 : -1));
      ctx.fillStyle = "#4a2e18"; ctx.beginPath(); ctx.arc(0, 0, 12 + (i ? p : 1 - p) * 10, 0, 7); ctx.fill();
      ctx.fillStyle = "#f2e6c6"; ctx.beginPath(); ctx.arc(0, 0, 9, 0, 7); ctx.fill();
      ctx.fillStyle = "#2f2f33"; for (let k = 0; k < 6; k++) { ctx.rotate(Math.PI / 3); ctx.fillRect(-1.5, -9, 3, 5); }
      ctx.restore();
    });
    // pencil in left reel
    ctx.save(); ctx.translate(252, 226); ctx.rotate(g.spin - 0.9);
    ctx.fillStyle = "#e2b23a"; ctx.fillRect(0, -7, 190, 14); ctx.fillStyle = "#d97a7a"; ctx.fillRect(190, -7, 18, 14);
    ctx.restore();
    // progress
    ctx.fillStyle = "rgba(43,33,26,.6)"; ctx.fillRect(150, 330, 300, 18);
    ctx.fillStyle = "#d9a23a"; ctx.fillRect(150, 330, 300 * p, 18);
    ctx.fillStyle = "#2b211a"; ctx.font = font(22);
    ctx.fillText(p < 1 ? "Gol-gol ghumao..." : "Ho gaya!", 20, 40); ctx.fillText(`${Math.max(0, Math.ceil(35 - t))}s`, 540, 40);
    if (g.done) banner(ctx, g.won ? "Gaana chal pada!" : "Aadhi tape bachi", g.won ? "Mama ji khush" : "Phir bhi sunenge");
    grain(ctx, 4, 0.05);
  }, !over);
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const g = s.current;
    if (g.done || (e.buttons === 0 && e.pointerType === "mouse")) { g.last = null; return; }
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W - 300, y = ((e.clientY - r.top) / r.height) * H - 210;
    const a = Math.atan2(y, x);
    if (g.last !== null) {
      let d = a - g.last; if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2;
      g.wound += Math.abs(d); g.spin += Math.abs(d);
    }
    g.last = a;
  };
  return <GameShell canvas={<canvas ref={ref} className="game-canvas" onPointerMove={move} onPointerDown={move} onPointerUp={() => (s.current.last = null)} style={{ touchAction: "none" }} />} done={over} onDone={() => onDone(s.current.won ? 1 : 0)} hint="Screen pe ungli se bade circle banao" />;
}

function GameShell({ canvas, done, onDone, hint }: { canvas: React.ReactNode; done: boolean; onDone: () => void; hint: string }) {
  return (
    <div className="game">
      <div className="game-frame">{canvas}</div>
      {done ? <button className="btn" onClick={onDone}>Aage chalo →</button> : <p className="hint">{hint}</p>}
    </div>
  );
}

export const GAMES: Record<GameId, (p: GameProps) => React.JSX.Element> = { cricket: Cricket, kite: Kite, antenna: Antenna, cassette: Cassette };
