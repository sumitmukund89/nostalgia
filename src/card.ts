import type { Kid, Memory } from "./story";

const load = (src: string) =>
  new Promise<HTMLImageElement | null>((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });

/** A 1080×1350 share card styled like a slam-book page with a taped photo. */
export async function makeCard(name: string, kid: Kid, memories: Memory[], title: string): Promise<Blob> {
  // Fonts only load once used, so ask for each one before drawing.
  await Promise.all(["64px 'Rozha One'", "44px Kalam", "28px 'Special Elite'"].map((f) => document.fonts.load(f).catch(() => null)));
  const W = 1080, H = 1350, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d")!;

  // aged paper
  x.fillStyle = "#efe3c8"; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 4000; i++) { x.fillStyle = `rgba(120,80,40,${Math.random() * 0.05})`; x.fillRect(Math.random() * W, Math.random() * H, 3, 3); }
  const v = x.createRadialGradient(W / 2, H / 2, 300, W / 2, H / 2, 900); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(90,50,20,.35)");
  x.fillStyle = v; x.fillRect(0, 0, W, H);
  // ruled lines + margin
  x.strokeStyle = "rgba(61,93,138,.25)"; x.lineWidth = 2;
  for (let y = 300; y < H - 80; y += 56) { x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); }
  x.strokeStyle = "rgba(184,53,45,.5)"; x.beginPath(); x.moveTo(110, 0); x.lineTo(110, H); x.stroke();

  x.fillStyle = "#2b211a"; x.font = "64px 'Rozha One'"; x.fillText("Mera 90s ka bachpan", 150, 140);
  x.font = "44px Kalam"; x.fillStyle = "#b5532a"; x.fillText(`${name} · ${title}`, 150, 215);

  // taped polaroid
  const img = await load(kid === "boy" ? "/photos/boy.jpg" : "/photos/girl.jpg");
  x.save(); x.translate(770, 330); x.rotate(0.06);
  x.fillStyle = "#fbf7ee"; x.shadowColor = "rgba(0,0,0,.3)"; x.shadowBlur = 20; x.fillRect(0, 0, 250, 300); x.shadowBlur = 0;
  if (img) { const s = Math.max(220 / img.width, 230 / img.height); const w = img.width * s, h = img.height * s; x.save(); x.beginPath(); x.rect(15, 15, 220, 230); x.clip(); x.drawImage(img, 15 + (220 - w) / 2, 15 + (230 - h) / 4, w, h); x.restore(); }
  else { x.fillStyle = "#cdb38a"; x.fillRect(15, 15, 220, 230); x.fillStyle = "#2b211a"; x.font = "120px serif"; x.fillText(kid === "boy" ? "👦🏽" : "👧🏽", 55, 180); }
  x.fillStyle = "rgba(240,220,150,.75)"; x.fillRect(80, -14, 90, 34);
  x.fillStyle = "#2b211a"; x.font = "32px Kalam"; x.fillText(name, 22, 285);
  x.restore();

  // memories
  x.font = "40px Kalam"; x.fillStyle = "#2b211a"; x.fillText("Potli mein yaadein:", 150, 320 + 0);
  memories.slice(0, 10).forEach((m, i) => {
    const y = 400 + i * 84;
    x.font = "48px serif"; x.fillText(m.icon, 150, y + 6);
    x.font = "38px Kalam"; x.fillStyle = "#2b211a"; x.fillText(m.name, 225, y, 520);
    x.font = "28px 'Special Elite'"; x.fillStyle = "#6a5a48"; x.fillText(m.note, 225, y + 36, 520);
    x.fillStyle = "#2b211a";
  });

  x.font = "34px 'Special Elite'"; x.fillStyle = "#3d5d8a";
  x.fillText(`Apna bachpan jiyo: ${location.host}`, 150, H - 60);
  return new Promise((res) => c.toBlob((b) => res(b!), "image/png"));
}
