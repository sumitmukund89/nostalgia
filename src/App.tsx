import { useEffect, useMemo, useState } from "react";
import { CHAPTERS, DEFAULT_NAMES, GAME_MEMORY, fill, type Kid, type Memory } from "./story";
import { SCENES, KidStandIn } from "./art";
import { GAMES } from "./games";
import { makeCard } from "./card";

type Save = { kid: Kid; name: string; step: number; memories: Memory[] };
const KEY = "bachpan-save-v1";
const load = (): Save | null => { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; } };
const store = (s: Save | null) => { try { s ? localStorage.setItem(KEY, JSON.stringify(s)) : localStorage.removeItem(KEY); } catch { /* private mode */ } };

const PORTRAIT: Record<Kid, string> = { boy: "/photos/boy.jpg", girl: "/photos/girl.jpg" };

// Shows a photo if it exists, otherwise the painted stand-in.
function Photo({ src, fallback, alt }: { src?: string; fallback: React.ReactNode; alt: string }) {
  const [ok, setOk] = useState<boolean | null>(src ? null : false);
  useEffect(() => {
    if (!src) return setOk(false);
    const i = new Image(); i.onload = () => setOk(true); i.onerror = () => setOk(false); i.src = src;
  }, [src]);
  if (ok) return <img src={src} alt={alt} className="photo-img" />;
  return <>{fallback}</>;
}

export default function App() {
  const [save, setSave] = useState<Save | null>(load);
  const [screen, setScreen] = useState<"intro" | "pick" | "story" | "end">(() => (load() ? "story" : "intro"));
  useEffect(() => store(save), [save]);

  if (screen === "intro") return <Intro onStart={() => setScreen(save ? "story" : "pick")} resume={!!save} />;
  if (screen === "pick" || !save)
    return <Pick onPick={(kid, name) => { setSave({ kid, name, step: 0, memories: [] }); setScreen("story"); }} />;
  if (screen === "end" || save.step >= CHAPTERS.length)
    return <End save={save} onRestart={() => { setSave(null); setScreen("pick"); }} />;
  return <Story key={save.step} save={save} setSave={setSave} onEnd={() => setScreen("end")} />;
}

/* ---------- Intro: an old TV switching on ---------- */
function Intro({ onStart, resume }: { onStart: () => void; resume: boolean }) {
  return (
    <main className="intro">
      <div className="tv">
        <div className="tv-screen">
          <div className="static" />
          <div className="tv-content">
            <p className="kicker">Ek samay ki baat hai...</p>
            <h1>Woh Bhi Kya Din The</h1>
            <p className="tagline">90s ka bachpan, phir se jiyo</p>
          </div>
        </div>
        <div className="tv-knobs"><span /><span /><i /><i /><i /></div>
      </div>
      <button className="btn big" onClick={onStart}>{resume ? "Wahin se shuru karo ▶" : "TV chalu karo ▶"}</button>
      <p className="fine">5 minute ka safar · tiffin se nani ke ghar tak</p>
    </main>
  );
}

/* ---------- Pick a kid ---------- */
function Pick({ onPick }: { onPick: (k: Kid, name: string) => void }) {
  const [kid, setKid] = useState<Kid | null>(null);
  const [name, setName] = useState("");
  return (
    <main className="pick">
      <h2 className="hand">Apna bachpan chuno</h2>
      <div className="polaroids">
        {(["boy", "girl"] as Kid[]).map((k, i) => (
          <button key={k} className={`polaroid ${kid === k ? "on" : ""}`} style={{ rotate: i ? "3deg" : "-4deg" }} onClick={() => { setKid(k); setName(""); }}>
            <span className="tape" />
            <div className="polaroid-img"><Photo src={PORTRAIT[k]} alt={DEFAULT_NAMES[k]} fallback={<KidStandIn kid={k} />} /></div>
            <span className="caption">{k === "boy" ? "Ladka" : "Ladki"}</span>
          </button>
        ))}
      </div>
      {kid && (
        <form className="namebox" onSubmit={(e) => { e.preventDefault(); onPick(kid, (name.trim() || DEFAULT_NAMES[kid]).slice(0, 18)); }}>
          <label className="hand">Ghar mein sab kya bulaate the?</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder={DEFAULT_NAMES[kid]} maxLength={18} autoFocus />
          <button className="btn">Chalo bachpan mein →</button>
        </form>
      )}
    </main>
  );
}

/* ---------- Story chapters ---------- */
function Story({ save, setSave, onEnd }: { save: Save; setSave: (s: Save) => void; onEnd: () => void }) {
  const ch = CHAPTERS[save.step];
  const [picked, setPicked] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [gameMem, setGameMem] = useState<Memory | null>(null);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, []);

  const f = (s: string) => fill(s, save.name, save.kid);
  const Scene = SCENES[ch.art];
  const won = picked !== null && ch.choices ? ch.choices[picked].memory : gameMem;
  const next = () => {
    const memories = won ? [...save.memories.filter((m) => m.id !== won.id), won] : save.memories;
    const step = save.step + 1;
    setSave({ ...save, step, memories });
    if (step >= CHAPTERS.length) onEnd();
  };
  const Game = ch.game ? GAMES[ch.game] : null;

  return (
    <main className="story">
      <header className="topbar">
        <span className="hand small">{save.name} ki diary</span>
        <div className="dots">{CHAPTERS.map((c, i) => <i key={c.id} className={i < save.step ? "done" : i === save.step ? "now" : ""} />)}</div>
        <span className="bag" title="Yaadein">🎒 {save.memories.length}</span>
      </header>

      <article className="page">
        <p className="stamp">{ch.time}</p>
        <h2>{ch.title}</h2>

        {playing && Game ? (
          <Game onDone={(score) => { setGameMem(GAME_MEMORY[ch.game!](score)); setPlaying(false); }} />
        ) : (
          <div className="scene">
            <Photo src={ch.photo?.[save.kid]} alt={ch.title} fallback={<Scene />} />
          </div>
        )}

        <p className="narration">{f(ch.intro)}</p>

        {ch.choices && picked === null && (
          <div className="choices">
            {ch.choices.map((c, i) => (
              <button key={i} className="choice" onClick={() => setPicked(i)}>
                <span className="tick">☐</span>{f(c.label)}
              </button>
            ))}
          </div>
        )}

        {ch.game && !gameMem && !playing && (
          <div className="choices">
            <p className="hint">{ch.gameIntro}</p>
            <button className="btn" onClick={() => setPlaying(true)}>Khelo ▶</button>
          </div>
        )}

        {picked !== null && <p className="result">{f(ch.choices![picked].result)}</p>}

        {won && (
          <div className="memory-pop">
            <span className="icon">{won.icon}</span>
            <div><b>Yaad mili: {won.name}</b><small>{won.note}</small></div>
          </div>
        )}
        {won && <button className="btn" onClick={next}>{save.step + 1 < CHAPTERS.length ? "Agla din →" : "Bachpan ki potli kholo →"}</button>}
      </article>
    </main>
  );
}

/* ---------- Ending: slam book + share card ---------- */
function End({ save, onRestart }: { save: Save; onRestart: () => void }) {
  const [url, setUrl] = useState<string | null>(null);
  const [blob, setBlob] = useState<Blob | null>(null);
  const title = useMemo(() => verdict(save.memories), [save.memories]);
  useEffect(() => {
    let alive = true;
    makeCard(save.name, save.kid, save.memories, title).then((b) => { if (alive) { setBlob(b); setUrl(URL.createObjectURL(b)); } });
    return () => { alive = false; };
  }, [save, title]);

  const share = async () => {
    const text = `Maine apna 90s ka bachpan phir se jiya 🎒 ${save.memories.length} yaadein mili. Tum bhi try karo: ${location.origin}`;
    const file = blob ? new File([blob], "mera-bachpan.png", { type: "image/png" }) : null;
    if (file && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], text }); return; } catch { /* cancelled */ } }
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <main className="end">
      <h2 className="hand">{save.name} ki slam book</h2>
      <div className="slam">
        <p><b>Naam:</b> {save.name}</p>
        <p><b>Khitaab:</b> {title}</p>
        <p><b>Potli mein:</b></p>
        <ul className="memories">
          {save.memories.map((m) => <li key={m.id}><span>{m.icon}</span><div><b>{m.name}</b><small>{m.note}</small></div></li>)}
        </ul>
      </div>
      {url && <img className="card-preview" src={url} alt="Share card" />}
      <div className="row">
        <button className="btn" onClick={share}>WhatsApp pe bhejo</button>
        {url && <a className="btn ghost" href={url} download="mera-bachpan.png">Save karo</a>}
      </div>
      <button className="link" onClick={onRestart}>Phir se bachpan jiyo ↺</button>
    </main>
  );
}

// A fun title that depends on the choices made, so friends get different ones.
const TITLES = ["Gully ka Captain", "Recess ka Raja", "Antenna Engineer", "Pench ka Ustaad", "Dadi ki Laadli Jaan", "Back-bench Professor", "Gola Gang ka Leader", "Cassette Doctor", "Chhat ka Champion"];
const verdict = (m: Memory[]) => TITLES[m.reduce((a, x) => a + [...x.id].reduce((b, ch) => b + ch.charCodeAt(0), 0), 0) % TITLES.length];
