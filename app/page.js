"use client";
import { useState, useEffect, useRef } from "react";

const MODELS = [
  { id: "nano-banana-3-v7", nama: "Gambar hemat", info: "±150–200 Kredit", res: ["1k", "2k"], rasio: ["1:1", "9:16", "16:9", "3:4", "4:3"] },
  { id: "nano-banana-3", nama: "Gambar kualitas tinggi", info: "±500–800 Kredit", res: ["1k", "2k"], rasio: ["1:1", "9:16", "16:9", "3:4", "4:3"] },
  { id: "muse", nama: "Video 10 detik", info: "300 Kredit", res: ["720p"], rasio: ["9:16", "16:9", "1:1"] },
];

export default function Home() {
  const [sandi, setSandi] = useState("");
  const [model, setModel] = useState(MODELS[0].id);
  const m = MODELS.find((x) => x.id === model);
  const [res, setRes] = useState(m.res[0]);
  const [rasio, setRasio] = useState(m.rasio[0]);
  const [prompt, setPrompt] = useState("");
  const [saldo, setSaldo] = useState(null);
  const [pesan, setPesan] = useState("");
  const [galat, setGalat] = useState("");
  const [hasil, setHasil] = useState(null);
  const [sibuk, setSibuk] = useState(false);
  const timer = useRef(null);

  const api = (body) =>
    fetch("/api/zt", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-app-password": sandi },
      body: JSON.stringify(body),
    }).then(async (r) => ({ ok: r.ok, data: await r.json().catch(() => ({})) }));

  useEffect(() => { setSandi(sessionStorage.getItem("zt") || ""); }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { setRes(m.res[0]); setRasio(m.rasio[0]); }, [model]);

  async function muatSaldo() {
    sessionStorage.setItem("zt", sandi);
    const { ok, data } = await api({ action: "balance" });
    if (ok) setSaldo(data.balance ?? data.credits ?? JSON.stringify(data));
    else setGalat(data.error?.message || "Gagal memuat saldo.");
  }

  async function buat() {
    setGalat(""); setHasil(null); setSibuk(true); setPesan("Mengirim order…");
    sessionStorage.setItem("zt", sandi);
    const { ok, data } = await api({ action: "create", model, prompt, resolution: res, aspect_ratio: rasio });
    if (!ok) { setGalat(data.error?.message || "Order gagal."); setSibuk(false); setPesan(""); return; }
    setPesan("Diproses… (Kredit ditahan: " + data.cost + ")");
    cek(data.id);
  }

  async function cek(id) {
    const { data } = await api({ action: "status", id });
    if (data.status === "succeeded") {
      setHasil(data.output); setPesan("Selesai. Biaya: " + data.cost + " Kredit."); setSibuk(false); muatSaldo();
    } else if (data.status === "failed") {
      setGalat(data.error?.message || "Gagal dibuat. Kredit dikembalikan."); setPesan(""); setSibuk(false); muatSaldo();
    } else {
      const antre = data.progress?.queue_ahead;
      setPesan(antre ? "Mengantre (" + antre + " di depan)…" : "Sedang dibuat…");
      timer.current = setTimeout(() => cek(id), 8000);
    }
  }

  return (
    <main>
      <header>
        <div className="logo"><i /> Zerotech</div>
        <div className="saldo">{saldo !== null ? "Saldo: " + saldo + " Kredit" : ""}</div>
      </header>

      <div className="panel">
        <label htmlFor="sandi">Sandi</label>
        <input id="sandi" type="password" value={sandi} onChange={(e) => setSandi(e.target.value)} onBlur={() => sandi && muatSaldo()} />

        <label htmlFor="model">Jenis</label>
        <select id="model" value={model} onChange={(e) => setModel(e.target.value)}>
          {MODELS.map((x) => <option key={x.id} value={x.id}>{x.nama} ({x.info})</option>)}
        </select>

        <label htmlFor="prompt">Deskripsi</label>
        <textarea id="prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Contoh: botol parfum di atas batu, cahaya senja" />

        <div className="row">
          <div>
            <label htmlFor="rasio">Rasio</label>
            <select id="rasio" value={rasio} onChange={(e) => setRasio(e.target.value)}>{m.rasio.map((r) => <option key={r}>{r}</option>)}</select>
          </div>
          <div>
            <label htmlFor="res">Resolusi</label>
            <select id="res" value={res} onChange={(e) => setRes(e.target.value)}>{m.res.map((r) => <option key={r}>{r}</option>)}</select>
          </div>
        </div>

        <button onClick={buat} disabled={sibuk || !prompt.trim() || !sandi}>{sibuk ? "Memproses…" : "Buat sekarang"}</button>
      </div>

      {pesan && <p className="status" role="status">{pesan}</p>}
      {galat && <p className="status error" role="alert">{galat}</p>}

      {hasil && (
        <div className="panel hasil">
          {hasil.type?.startsWith("video")
            ? <video src={hasil.url} controls playsInline />
            : <img src={hasil.url} alt="Hasil gambar" />}
          <a href={hasil.url} target="_blank" rel="noreferrer">Buka dan simpan (tersedia 7 hari)</a>
        </div>
      )}
    </main>
  );
               }
