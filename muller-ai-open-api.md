# Muller AI Open API — dokumentasi lengkap (untuk developer & agen AI)

Dokumen ini dibuat otomatis dari server dan selalu terbaru (harga, status model, aturan media). Berikan alamat ini ke agen AI Anda: https://mullerai.id/api/open/v1/docs.md . Spesifikasi OpenAPI: https://mullerai.id/api/open/v1/openapi.json

## Ringkasan
- Base URL: `https://mullerai.id/api/open/v1` · semua jawaban JSON · waktu ISO 8601 · mata uang Kredit (1 Kredit = Rp1).
- Isi layanan: video (Kling, Seedance, Wan, Grok, Veo, Minimax, Omni Flash, Muller Motion, Lipsync, dll.), gambar (Nano Banana, GPT Image, Seedream, Grok Image), dan alat foto (Upscale, Face Swap). Daftar & harga live: `GET /models`.
- Alur: unggah media (opsional) → `POST /tasks` → tunggu webhook atau `GET /tasks/{id}` → unduh `output.url` (maks 7 hari).
- Hasil juga masuk galeri Web Studio akun, dan dikirim ke Telegram (@motionmu_bot) bila akun tertaut ke Telegram (matikan per order dengan `"send_to_telegram": false` di `POST /tasks`).
- Tidak ada mode gratis. Harga sama dengan Web Studio Muller AI. Harga model ekonomis dapat berubah sewaktu-waktu dan model tidak selalu tersedia. Selalu cek GET /models sebelum order; biaya final tercantum di jawaban POST /tasks.
- Kredit task gagal atau melewati batas waktu dikembalikan otomatis (lihat field `refunded`).
- Saldo API = Kredit akun Muller AI yang sama dengan Web Studio & bot Telegram (satu dompet, tidak ada saldo API terpisah). Top up di Web Studio/bot langsung bisa dipakai untuk API; semua potongan tercatat di `GET /ledger`.

## Mendapatkan kunci API (dilakukan manusia sekali saja)
1. Login di https://mullerai.id/developer (bagian Dasbor) dengan akun Muller AI.
2. Centang persetujuan Ketentuan Developer.
3. Klik Buat kunci baru → simpan kunci `mlr_live_...` (hanya tampil sekali). Opsional: batasi ke IP server.
Simpan kunci di server/variabel lingkungan, jangan di aplikasi HP atau browser.

## Autentikasi
Header `Authorization: Bearer mlr_live_...` (atau `X-API-Key`). Kunci TIDAK diterima lewat query URL. 20 kunci salah dari satu IP dalam 10 menit → `429 too_many_failed_auth`.

## Model, harga live & aturan media
Model video: `omni-flash`, `muse`, `muller-motion`, `lipsync-hd`. Model gambar (sejak 19 Nov 2026): `nano-banana-pro`, `nano-banana-3`, `nano-banana-3-v7`, `nano-banana-2-1`, `gpt-image-2-6-flare`, `gpt-image-2-6-sunburst`, `gpt-image-2-5-flare`, `gpt-image-2-5-sunburst`, `seedream-4-5`, `seedream-5-lite`, `seedream-5-pro`, `seedream-5-5`, `grok-image-2`, `seedream-5-0-pro-v2`, `nano-banana-2-v10`, `nano-banana-2-1-v7`, `nano-banana-pro-v7`, `nano-banana-2-lite-v7`, `kling-v3-image-r2`, `grok-2-0-image-r4`. Alat foto (harga tetap): `upscale-hd`, `upscale-hd-face`, `upscale-pro-high`, `upscale-pro-ultra`, `upscale-gambar-v1`, `upscale-gambar-v2`, `upscale-gambar-v3`, `upscale-muller-ai-v4`, `upscale-muller-ai-v2`, `upscale-muller-ai-v3`, `face-swap`. Model video lain (sejak 19 Nov 2026): `kling-4-0`, `kling-3-0`, `kling-3-0-turbo`, `kling-2-5-turbo-pro`, `kling-3-0-v1`, `kling-2-6-v1`, `kling-2-5-turbo-v1`, `mc-kling-2-6-standard-r3`, `mc-kling-2-6-pro-r3`, `seedance-2-5`, `seedance-2-5-kw-15s-v9`, `grok-1-5-full-hd-15s-v9`, `seedance-2-0-mini`, `wan-3-0`, `wan-3-0-max-30s-v8`, `wan-3-0-omni-30s-v8`, `wan-3-0-hindia-15s-v8`, `minimax-h3-v2-20s-v8`, `seedance-2-5-max-30s-v8`, `kling-3-0-11s-v8`, `kling-2-6-10s-v8`, `kling-2-5-turbo-10s-v8`, `motion-control-30s-v8`, `mc-hd-1080p-30s-v8`, `kling-mc-2-6-std-v8`, `wan-3-0-30s-v8`, `wan-3-0-prime-30s-v8`, `kling-4-0-20s-v8`, `seedance-2-5-pro-30s-v8`, `seedance-2-5-draft-30s-v8`, `seedance-2-5-flash-30s-v8`, `wan-3-0-x-30s-v8`, `happywan-standard-45s-v8`, `happywan-prime-45s-v8`, `video-upscaler-hd-v8`, `video-upscaler-v13`, `veo-3-1-lite-v7`, `omni-flash-v7`, `wan-3-0-video-v1`, `wan-3-0-prime-v1`, `wan-motion-15s-v11`, `grok-1-5-r1`, `grok-1-5-video`, `grok-1-5-lite-v6`, `grok-lower-v6`, `minimax-h3-video`, `minimax-h3-video-v1`, `minimax-h3-1080p-15s-v5`, `minimax-h3-720p-30s-v5`, `wan-3-720p-30s-v5`, `kling-4-20s-v5`, `wan-3-r2v-720p-30s-v5`, `kling-4-r2v-15s-v5`, `seedance-2-5-15s-v5`, `seedance-2-15s-v5`, `kling-4-0-15s-v5`, `kling-2-1-pro-10s-v5`, `kling-2-5-turbo-10s-v5`, `grok-imagine-1-5-15s-v5`, `kling-3-0-10s-v5`, `kling-3-0-15s-v5`, `hailuo-2-3-std-10s-v5`, `hailuo-2-3-pro-10s-v5`, `ltx-2-3-10s-v5`, `ltx-2-5-pro-10s-v5`, `ltx-2-5-fast-10s-v5`, `happyhorse-1-1`, `agnes-video-2-5`, `veo-3-1-fast-v6`, `betamotion-1080p-pro`, `betamotion-1080p-plus`, `motion-pro-3-0-30s-v9`, `motion-pro-2-6-v9`, `kling-2-6-pro-30s-v5`, `minimax-h3-video-ref-15s-v5`, `mc-kling-2-6-std-30s-v1`, `mc-kling-2-6-pro-30s-v1`, `mc-kling-3-0-std-30s-v1`, `mc-kling-3-0-pro-30s-v1`, `kling-o3-pro-fhd-10s-v1`, `kling-3-0-turbo-fast-13s-v1`, `grok-imagine-video-10s-v1`, `wan-3-0-hindia-15s-v1`, `kling-4-0-v1`, `omni-flash-10s-v1`, `happy-horse-1-1-10s-v1`, `happy-horse-10s-v1`, `kling-v3-standard-9s-v1`, `grok-1-5-1080p-15s-v5`, `grok-1-5-720p-15s-v5`, `grok-2-0-video-15s-v5`, `grok-2-0-video-30s-v5`, `seedance-2-5-30s-v5`, `minimax-lipsync-pro-30s-v5`, `kling-2-6-pro-motion-control-v2`, `kling-mc-3-0-pro-v2`, `mc-hd-1080p-v2`, `muller-lipsync`, `omni-flash-1-1-v10`, `veo-3-1-fast-v7`, `omni-flash-extend-v3`, `omni-flash-extend-15-detik-v3`, `seedance-2-5-kw-super-v3`, `seedance-2-5-v3`, `grok-1-5-grok-4-v12`, `seedance-2-0-cheaper-v6`, `minimax-h3-video-v2`, `seedance-2-0-mini-v2`, `kling-2-5-turbo-v2`, `kling-2-5-turbo-video-official-r2`, `kling-2-6-pro-video-v2`, `kling-3-0-turbo-fast-v2`, `kling-4-0-flash-v2`, `kling-4-0-standar-v2`, `grok-imagine-video-v2`, `kling-2-1-standard-premium`, `kling-2-1-pro-premium`, `seedance-2-5-30s-v8`, `kling-4-v8`, `wan-3-0-v14`, `happyhorse-1-0-video-edit`. Model video lain: harga sama di semua mode; syarat tiap mode (mis. `f2f` = 2 foto awal & akhir, `v2v` = wajib video) diperiksa sebelum saldo dipotong.

### `omni-flash` — Omni Flash (tersedia)
Video sinematik 10 atau 15 detik dari teks, foto pembuka, racikan 1-3 foto, atau tiru gerakan video.
Tagihan: per video. aspect_ratio: 16:9, 9:16. resolution: 720p, 1080p.

| mode | durasi | harga (Kredit) | tersedia | images | video acuan | audio | prompt | batas waktu |
|---|---|---|---|---|---|---|---|---|
| `text` | 10 dtk | 400 per video | ya | - | - | - | wajib | 40 menit |
| `text` | 15 dtk | 500 per video | ya | - | - | - | wajib | 40 menit |
| `start_frame` | 10 dtk | 400 per video | ya | 1 | - | - | wajib | 40 menit |
| `start_frame` | 15 dtk | 500 per video | ya | 1 | - | - | wajib | 40 menit |
| `ingredients` | 10 dtk | 400 per video | ya | 1-3 | - | - | wajib | 40 menit |
| `ingredients` | 15 dtk | 500 per video | ya | 1-3 | - | - | wajib | 40 menit |
| `reference` | 10 dtk | 400 per video | ya | 0-1 | wajib 3-10 dtk | - | opsional | 40 menit |

### `muse` — Muse (tersedia)
Video 10 detik bersuara, sangat hemat. Dari teks saja atau 1-5 foto acuan.
Tagihan: per video. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p.

| mode | durasi | harga (Kredit) | tersedia | images | video acuan | audio | prompt | batas waktu |
|---|---|---|---|---|---|---|---|---|
| `default` | 10 dtk | 300 per video | ya | 0-5 | - | - | wajib | 40 menit |
- Bila memakai foto, bentuk video otomatis mengikuti foto pertama (aspect_ratio diabaikan).

### `muller-motion` — Muller Motion (tersedia)
Gerakkan foto karakter mengikuti video acuan. Dua pilihan: 30s (maks 30 detik) dan 23s (maks 23 detik). Wajah, baju & latar ikut foto.
Tagihan: per detik, minimal 5 detik.

| mode | durasi | harga (Kredit) | tersedia | images | video acuan | audio | prompt | batas waktu |
|---|---|---|---|---|---|---|---|---|
| `30s` | ikut video | 250 per detik | ya | 1 | wajib 3-30 dtk | - | tidak dipakai | 60 menit |
| `23s` | ikut video | 295 per detik | ya | 1 | wajib 3-23 dtk | - | tidak dipakai | 40 menit |
- Biaya per detik video acuan (minimal 5 detik), diukur server Muller AI.
- Bentuk video mengikuti foto karakter.

### `lipsync-hd` — Lipsync HD (tersedia)
Foto wajah berbicara/bernyanyi mengikuti suara hingga 60 detik.
Tagihan: per detik, minimal 5 detik. aspect_ratio: original, 9:16, 16:9.

| mode | durasi | harga (Kredit) | tersedia | images | video acuan | audio | prompt | batas waktu |
|---|---|---|---|---|---|---|---|---|
| `default` | ikut audio | 260 per detik | ya | 1 | - | wajib maks 30 dtk | tidak dipakai | 90 menit |
- Biaya per detik suara (minimal 5 detik), diukur server Muller AI.
- Sesekali pakaian di hasil bisa sedikit berubah dari foto.

### `nano-banana-pro` — Nano Banana Pro (tersedia)
Gambar sangat detail dari teks atau 1-3 foto acuan (karakter, produk, latar).
Tagihan: per gambar, harga PERKIRAAN (lihat bagian Tagihan model gambar). aspect_ratio: 1:1, 16:9, 9:16, 3:4, 4:3. resolution: 1k, 2k (bawaan 1k).

| resolution | ditahan saat order (Kredit) | tersedia | images | prompt | batas waktu |
|---|---|---|---|---|---|
| `1k` | ±875 | ya | opsional 0-3 | wajib | 10 menit |
| `2k` | ±875 | ya | opsional 0-3 | wajib | 10 menit |

### `nano-banana-3` — Nano Banana 3 (tersedia)
Model gambar terbaru Google dari teks atau 1-3 foto acuan, tulisan rapi, resolusi 1K sampai 8K.
Tagihan: per gambar, harga PERKIRAAN (lihat bagian Tagihan model gambar). aspect_ratio: auto, 1:1, 9:16, 16:9, 3:4, 4:3, 2:3, 3:2, 4:5, 5:4, 21:9. resolution: 1k, 2k, 4k, 8k (bawaan 1k).

| resolution | ditahan saat order (Kredit) | tersedia | images | prompt | batas waktu |
|---|---|---|---|---|---|
| `1k` | ±500 | ya | opsional 0-3 | wajib | 10 menit |
| `2k` | ±800 | ya | opsional 0-3 | wajib | 10 menit |
| `4k` | ±1.100 | ya | opsional 0-3 | wajib | 10 menit |
| `8k` | ±2.200 | ya | opsional 0-3 | wajib | 10 menit |

### `nano-banana-3-v7` — Nano Banana 3 · V7 (tersedia)
Nano Banana 3 versi hemat: dari teks atau 1-3 foto acuan, hasil 1K atau 2K. Saat ramai order antre sebentar.
Tagihan: per gambar, harga PERKIRAAN (lihat bagian Tagihan model gambar). aspect_ratio: 1:1, 9:16, 16:9, 3:4, 4:3. resolution: 1k, 2k (bawaan 2k).

| resolution | ditahan saat order (Kredit) | tersedia | images | prompt | batas waktu |
|---|---|---|---|---|---|
| `1k` | ±150 | ya | opsional 0-3 | wajib | 10 menit |
| `2k` | ±200 | ya | opsional 0-3 | wajib | 10 menit |

### `nano-banana-2-1` — Nano Banana 2.1 (tersedia)
Gambar cepat dari teks atau 1-3 foto acuan, sampai resolusi 4K.
Tagihan: per gambar, harga PERKIRAAN (lihat bagian Tagihan model gambar). aspect_ratio: auto, 1:1, 16:9, 9:16, 3:4, 4:3, 2:3, 3:2, 21:9. resolution: 1k, 2k, 4k (bawaan 1k).

| resolution | ditahan saat order (Kredit) | tersedia | images | prompt | batas waktu |
|---|---|---|---|---|---|
| `1k` | ±325 | ya | opsional 0-3 | wajib | 10 menit |
| `2k` | ±542 | ya | opsional 0-3 | wajib | 10 menit |
| `4k` | ±759 | ya | opsional 0-3 | wajib | 10 menit |

### `gpt-image-2-6-flare` — GPT Image 2.6 Flare (1K) (tersedia)
Gambar 1K dengan teks/tulisan rapi, dari teks atau 1-3 foto acuan.
Tagihan: per gambar, harga PERKIRAAN (lihat bagian Tagihan model gambar). aspect_ratio: auto, 1:1, 9:16, 16:9, 3:4, 4:3, 2:3, 3:2, 4:5, 5:4, 21:9. resolution: 1k (bawaan 1k).

| resolution | ditahan saat order (Kredit) | tersedia | images | prompt | batas waktu |
|---|---|---|---|---|---|
| `1k` | ±216 | ya | opsional 0-3 | wajib | 10 menit |

### `gpt-image-2-6-sunburst` — GPT Image 2.6 Sunburst (1K) (tersedia)
Gambar 1K gaya cerah & hangat, dari teks atau 1-3 foto acuan.
Tagihan: per gambar, harga PERKIRAAN (lihat bagian Tagihan model gambar). aspect_ratio: auto, 1:1, 9:16, 16:9, 3:4, 4:3, 2:3, 3:2, 4:5, 5:4, 21:9. resolution: 1k (bawaan 1k).

| resolution | ditahan saat order (Kredit) | tersedia | images | prompt | batas waktu |
|---|---|---|---|---|---|
| `1k` | ±216 | ya | opsional 0-3 | wajib | 10 menit |

### `gpt-image-2-5-flare` — GPT Image 2.5 Flare (2K) (tersedia)
Gambar 2K dengan teks/tulisan rapi, dari teks atau 1-3 foto acuan.
Tagihan: per gambar, harga PERKIRAAN (lihat bagian Tagihan model gambar). aspect_ratio: auto, 1:1, 9:16, 16:9, 3:4, 4:3. resolution: 2k (bawaan 2k).

| resolution | ditahan saat order (Kredit) | tersedia | images | prompt | batas waktu |
|---|---|---|---|---|---|
| `2k` | ±1.500 | ya | opsional 0-3 | wajib | 10 menit |

### `gpt-image-2-5-sunburst` — GPT Image 2.5 Sunburst (2K) (tersedia)
Gambar 2K gaya cerah & hangat, dari teks atau 1-3 foto acuan.
Tagihan: per gambar, harga PERKIRAAN (lihat bagian Tagihan model gambar). aspect_ratio: auto, 1:1, 9:16, 16:9, 3:4, 4:3. resolution: 2k (bawaan 2k).

| resolution | ditahan saat order (Kredit) | tersedia | images | prompt | batas waktu |
|---|---|---|---|---|---|
| `2k` | ±1.500 | ya | opsional 0-3 | wajib | 10 menit |

### `seedream-4-5` — Seedream 4.5 (tersedia)
Gambar 2K/4K dari teks atau 1-3 foto acuan.
Tagihan: per gambar, harga PERKIRAAN (lihat bagian Tagihan model gambar). aspect_ratio: 1:1, 16:9, 9:16, 3:4, 4:3. resolution: 2k, 4k (bawaan 2k).

| resolution | ditahan saat order (Kredit) | tersedia | images | prompt | batas waktu |
|---|---|---|---|---|---|
| `2k` | ±650 | ya | opsional 0-3 | wajib | 10 menit |
| `4k` | ±650 | ya | opsional 0-3 | wajib | 10 menit |

### `seedream-5-lite` — Seedream 5.0 Lite (tersedia)
Gambar 2K/3K hemat dari teks atau 1-3 foto acuan.
Tagihan: per gambar, harga PERKIRAAN (lihat bagian Tagihan model gambar). aspect_ratio: 1:1, 16:9, 9:16, 3:4, 4:3. resolution: 2k, 3k (bawaan 2k).

| resolution | ditahan saat order (Kredit) | tersedia | images | prompt | batas waktu |
|---|---|---|---|---|---|
| `2k` | ±550 | ya | opsional 0-3 | wajib | 10 menit |
| `3k` | ±550 | ya | opsional 0-3 | wajib | 10 menit |

### `seedream-5-pro` — Seedream 5.0 Pro (tersedia)
Gambar kualitas tinggi dari teks atau 1-3 foto acuan.
Tagihan: per gambar, harga PERKIRAAN (lihat bagian Tagihan model gambar). aspect_ratio: 1:1, 16:9, 9:16, 3:4, 4:3. resolution: 1k, 2k (bawaan 1k).

| resolution | ditahan saat order (Kredit) | tersedia | images | prompt | batas waktu |
|---|---|---|---|---|---|
| `1k` | ±700 | ya | opsional 0-3 | wajib | 10 menit |
| `2k` | ±700 | ya | opsional 0-3 | wajib | 10 menit |

### `seedream-5-5` — Seedream 5.5 (tersedia)
Gambar 1K-2K terbaru dari teks atau 1-3 foto acuan.
Tagihan: per gambar, harga PERKIRAAN (lihat bagian Tagihan model gambar). aspect_ratio: 1:1, 9:16, 16:9, 3:4, 4:3, 2:3, 3:2, 21:9, auto. resolution: 1k, 1.5k, 2k (bawaan 2k).

| resolution | ditahan saat order (Kredit) | tersedia | images | prompt | batas waktu |
|---|---|---|---|---|---|
| `1k` | ±345 | ya | opsional 0-3 | wajib | 10 menit |
| `1.5k` | ±345 | ya | opsional 0-3 | wajib | 10 menit |
| `2k` | ±604 | ya | opsional 0-3 | wajib | 10 menit |

### `grok-image-2` — Grok Image 2.0 (tersedia)
Gambar 2K dari teks saja (tanpa foto acuan).
Tagihan: per gambar, harga PERKIRAAN (lihat bagian Tagihan model gambar). aspect_ratio: 16:9, 9:16, 1:1, 3:4, 4:3, 2:3, 3:2. resolution: 2k (bawaan 2k).

| resolution | ditahan saat order (Kredit) | tersedia | images | prompt | batas waktu |
|---|---|---|---|---|---|
| `2k` | ±425 | ya | tidak dipakai | wajib | 10 menit |

### `upscale-hd` — Upscale HD Cepat (tersedia)
Perbesar & perjelas foto dalam ±20 detik. Cocok untuk foto umum: produk, pemandangan, desain.
Tagihan: harga TETAP 325 Kredit per gambar. images: wajib 1 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: ya.
- Bentuk & isi foto tetap; hanya diperbesar dan diperjelas.

### `upscale-hd-face` — Upscale HD Wajah (tersedia)
Perbesar & perjelas foto dengan perbaikan khusus wajah: mata, kulit, dan rambut lebih rapi.
Tagihan: harga TETAP 325 Kredit per gambar. images: wajib 1 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: ya.
- Bentuk & isi foto tetap; hanya diperbesar dan diperjelas.

### `upscale-pro-high` — Upscale Pro High (tersedia)
Versi Pro: detail & tekstur dipulihkan lebih banyak, hasil hingga ±2K.
Tagihan: harga TETAP 650 Kredit per gambar. images: wajib 1 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: ya.
- Bentuk & isi foto tetap; hanya diperbesar dan diperjelas.

### `upscale-pro-ultra` — Upscale Pro Ultra (tersedia)
Versi Pro paling jernih: detail halus seperti bulu, kain, dan rambut dipulihkan paling banyak.
Tagihan: harga TETAP 810 Kredit per gambar. images: wajib 1 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: ya.
- Bentuk & isi foto tetap; hanya diperbesar dan diperjelas.

### `face-swap` — Face Swap (Ganti Wajah) (tersedia)
Wajah dari foto kedua dipasang ke orang di foto pertama. Rambut, baju, latar & pose foto pertama tetap.
Tagihan: harga TETAP 200 Kredit per gambar. images: wajib 2 foto. prompt tidak dipakai. Batas waktu 15 menit. Tersedia: ya.
- images[0] = foto awal (orang yang wajahnya diganti), images[1] = foto wajah baru. Pakai foto wajah jelas menghadap kamera.

### `kling-4-0` — Kling 4.0 (tersedia)
Kling 4.0 generasi terbaru. Pilih mode: Teks ke Video, Foto ke Video, Frame Awal-Akhir, atau Referensi Multi (foto + video acuan; detik video acuan ikut dihitung).
Tagihan: per video, harga PERKIRAAN (ditahan saat order, biaya akhir dari pemakaian nyata). aspect_ratio: 16:9, 9:16, 1:1. resolution: 720p, 1080p (bawaan 720p). Batas waktu 45 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-10 | - | opsional |
| `i2v` Foto ke Video | 0-10 | - | opsional |
| `f2f` Frame Awal-Akhir | 0-10 | - | opsional |
| `r2v` Referensi Multi | 0-10 | opsional maks 15 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 720p | ±15.379 | ya |
| 10 dtk | 720p | ±30.757 | ya |
| 15 dtk | 720p | ±46.136 | ya |
| 20 dtk | 720p | ±61.515 | ya |
| 25 dtk | 720p | ±76.894 | ya |
| 30 dtk | 720p | ±92.272 | ya |
| 5 dtk | 1080p | ±22.933 | ya |
| 10 dtk | 1080p | ±45.866 | ya |
| 15 dtk | 1080p | ±68.800 | ya |
| 20 dtk | 1080p | ±91.733 | ya |
| 25 dtk | 1080p | ±114.666 | ya |
| 30 dtk | 1080p | ±137.599 | ya |
- Harga perkiraan: saldo ditahan saat order, biaya akhir dari pemakaian nyata; kelebihan kembali otomatis, kekurangan (jarang) dipotong.

### `kling-3-0` — Kling 3.0 (tersedia)

Tagihan: per video, harga PERKIRAAN (ditahan saat order, biaya akhir dari pemakaian nyata). aspect_ratio: 16:9, 9:16, 1:1. resolution: 720p, 1080p (bawaan 720p). Batas waktu 45 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-2 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 720p | ±7.554 | ya |
| 10 dtk | 720p | ±15.109 | ya |
| 15 dtk | 720p | ±22.663 | ya |
| 5 dtk | 1080p | ±9.713 | ya |
| 10 dtk | 1080p | ±19.426 | ya |
| 15 dtk | 1080p | ±29.139 | ya |
- Harga perkiraan: saldo ditahan saat order, biaya akhir dari pemakaian nyata; kelebihan kembali otomatis, kekurangan (jarang) dipotong.

### `kling-3-0-turbo` — Kling 3.0 Turbo (tersedia)

Tagihan: per video, harga PERKIRAAN (ditahan saat order, biaya akhir dari pemakaian nyata). aspect_ratio: 16:9, 9:16, 1:1. resolution: 720p, 1080p (bawaan 720p). Batas waktu 45 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-2 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 720p | ±9.713 | ya |
| 10 dtk | 720p | ±19.426 | ya |
| 15 dtk | 720p | ±29.139 | ya |
| 5 dtk | 1080p | ±11.871 | ya |
| 10 dtk | 1080p | ±23.743 | ya |
| 15 dtk | 1080p | ±35.614 | ya |
- Harga perkiraan: saldo ditahan saat order, biaya akhir dari pemakaian nyata; kelebihan kembali otomatis, kekurangan (jarang) dipotong.

### `kling-2-5-turbo-pro` — Kling 2.5 Turbo Pro (tersedia)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16, 1:1. Batas waktu 45 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | - | 4.500 | ya |
| 10 dtk | - | 9.000 | ya |

### `kling-3-0-v1` — Kling 3.0 (11s) · V1 (SEDANG TIDAK TERSEDIA)
Kling 3.0: gerakan paling halus di keluarga Kling ini. Teks ke video (prompt saja) atau foto ke video (1 foto + prompt), 11 detik, 720p, tanpa audio.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 11 dtk | 720p | - | tidak |

### `kling-2-6-v1` — Kling 2.6 (10s) · V1 (SEDANG TIDAK TERSEDIA)
Kling 2.6: gerakan lebih natural & detail lebih rapi. Teks ke video (prompt saja) atau foto ke video (1 foto + prompt), 10 detik, 720p / 1080p, tanpa audio.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p, 1080p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 720p | - | tidak |

### `kling-2-5-turbo-v1` — Kling 2.5 Turbo (10s) · V1 (SEDANG TIDAK TERSEDIA)
Kling 2.5 Turbo: video cepat dengan gerakan halus. Teks ke video (prompt saja) atau foto ke video (1 foto + prompt), 10 detik, 720p / 1080p, tanpa audio.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p, 1080p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 720p | - | tidak |

### `mc-kling-2-6-standard-r3` — MC Kling 2.6 Standard Ori · R3 (tersedia)
Kling 2.6 Standard Motion Control original lewat server resmi. Gerakan, ekspresi & sudut kamera dari video acuan, rasio hasil ikut foto. Hanya 1 orang. Flat 5–30 detik. Gunakan foto yang framing-nya mirip video acuan (full body / setengah badan); rasio, ukuran orang & latar ikut foto.
Tagihan: per video, harga tetap. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Acuan Gerakan (1 orang, 5–30 detik, bisa link) · satu adegan tanpa potonga | 1 | wajib maks 30 dtk | tidak dipakai |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | - | 12.800 | ya |

### `mc-kling-2-6-pro-r3` — MC Kling 2.6 Pro Ori · R3 (tersedia)
Kling 2.6 Pro Motion Control original lewat server resmi, detail lebih tinggi. Gerakan, ekspresi & sudut kamera dari video acuan, rasio hasil ikut foto. Hanya 1 orang. Flat 5–30 detik. Gunakan foto yang framing-nya mirip video acuan (full body / setengah badan); rasio, ukuran orang & latar ikut foto
Tagihan: per video, harga tetap. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Acuan Gerakan (1 orang, 5–30 detik, bisa link) · satu adegan tanpa potonga | 1 | wajib maks 30 dtk | tidak dipakai |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | - | 20.500 | ya |

### `seedance-2-5` — Seedance 2.5 (tersedia)

Tagihan: per video, harga PERKIRAAN (ditahan saat order, biaya akhir dari pemakaian nyata). aspect_ratio: auto. resolution: 480p, 720p, 1080p (bawaan 480p). Batas waktu 45 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 480p | ±11.871 | ya |
| 10 dtk | 480p | ±23.743 | ya |
| 15 dtk | 480p | ±35.614 | ya |
| 20 dtk | 480p | ±47.485 | ya |
| 25 dtk | 480p | ±59.356 | ya |
| 30 dtk | 480p | ±71.228 | ya |
| 5 dtk | 720p | ±25.901 | ya |
| 10 dtk | 720p | ±51.802 | ya |
| 15 dtk | 720p | ±77.703 | ya |
| 20 dtk | 720p | ±103.604 | ya |
| 25 dtk | 720p | ±129.505 | ya |
| 30 dtk | 720p | ±155.406 | ya |
| 5 dtk | 1080p | ±64.213 | ya |
| 10 dtk | 1080p | ±128.426 | ya |
| 15 dtk | 1080p | ±192.639 | ya |
| 20 dtk | 1080p | ±256.852 | ya |
| 25 dtk | 1080p | ±321.065 | ya |
| 30 dtk | 1080p | ±385.278 | ya |
- Harga perkiraan: saldo ditahan saat order, biaya akhir dari pemakaian nyata; kelebihan kembali otomatis, kekurangan (jarang) dipotong.

### `seedance-2-5-kw-15s-v9` — Seedance 2.5 KW 15s · V9 (SEDANG TIDAK TERSEDIA)
Seedance 2.5 versi hemat: hidupkan 1 foto jadi video 15 detik 1080p dengan audio otomatis. Rasio mengikuti foto.
Tagihan: per video, harga tetap. aspect_ratio: 9:16. resolution: 1080p (bawaan 1080p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 1080p | - | tidak |

### `grok-1-5-full-hd-15s-v9` — Grok 1.5 Full HD 15S · V9 (SEDANG TIDAK TERSEDIA)
Grok 1.5 Full HD 15 detik dengan suara: dari teks saja atau gabungkan hingga 4 foto acuan jadi satu adegan.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 1080p (bawaan 1080p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-4 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 1080p | - | tidak |

### `seedance-2-0-mini` — Seedance 2.0 Mini (tersedia)

Tagihan: per video, harga PERKIRAAN (ditahan saat order, biaya akhir dari pemakaian nyata). aspect_ratio: 9:16, 16:9. resolution: 480p, 720p (bawaan 720p). Batas waktu 45 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 480p | ±4.317 | ya |
| 10 dtk | 480p | ±8.634 | ya |
| 15 dtk | 480p | ±12.951 | ya |
| 5 dtk | 720p | ±8.634 | ya |
| 10 dtk | 720p | ±17.267 | ya |
| 15 dtk | 720p | ±25.901 | ya |
- Harga perkiraan: saldo ditahan saat order, biaya akhir dari pemakaian nyata; kelebihan kembali otomatis, kekurangan (jarang) dipotong.

### `wan-3-0` — Wan 3.0 (tersedia)
Wan 3.0 + audio otomatis. Pilih mode: Teks ke Video, Foto ke Video, Frame Awal-Akhir, Referensi Multi, atau Video ke Video (ganti karakter di video dengan karakter dari foto).
Tagihan: per video, harga PERKIRAAN (ditahan saat order, biaya akhir dari pemakaian nyata). aspect_ratio: auto, 16:9, 9:16, 1:1, 4:3, 3:4. resolution: 480p, 720p, 1080p (bawaan 480p). Batas waktu 45 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video (aspect_ratio: 9:16, 16:9, 1:1, 4:3, 3:4) | 0-9 | - | opsional |
| `i2v` Foto ke Video | 0-9 | - | opsional |
| `f2f` Frame Awal-Akhir | 0-9 | - | opsional |
| `r2v` Referensi Multi | 0-9 | opsional maks 15 dtk | opsional |
| `v2v` Video ke Video | 0-9 | wajib maks 15 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 480p | ±4.047 | ya |
| 10 dtk | 480p | ±8.094 | ya |
| 15 dtk | 480p | ±12.141 | ya |
| 20 dtk | 480p | ±16.188 | ya |
| 25 dtk | 480p | ±20.235 | ya |
| 30 dtk | 480p | ±24.282 | ya |
| 5 dtk | 720p | ±8.094 | ya |
| 10 dtk | 720p | ±16.188 | ya |
| 15 dtk | 720p | ±24.282 | ya |
| 20 dtk | 720p | ±32.376 | ya |
| 25 dtk | 720p | ±40.470 | ya |
| 30 dtk | 720p | ±48.564 | ya |
| 5 dtk | 1080p | ±16.188 | ya |
| 10 dtk | 1080p | ±32.376 | ya |
| 15 dtk | 1080p | ±48.564 | ya |
| 20 dtk | 1080p | ±64.753 | ya |
| 25 dtk | 1080p | ±80.941 | ya |
| 30 dtk | 1080p | ±97.129 | ya |
- Harga perkiraan: saldo ditahan saat order, biaya akhir dari pemakaian nyata; kelebihan kembali otomatis, kekurangan (jarang) dipotong.

### `wan-3-0-max-30s-v8` — Wan 3.0 Max 30s · V8 (SEDANG TIDAK TERSEDIA)
Wan 3.0 Max durasi 5–30 detik, 480p / 720p / 1080p. Pilih mode: Teks ke Video, Foto ke Video (1 foto awal), atau Referensi Multi (hingga 10 foto + video acuan maks 15 detik). Pakai video acuan = durasi maks 15 detik. Tanpa audio. Harga mengikuti resolusi & durasi.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9. resolution: 480p (bawaan 480p). Batas waktu 100 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-10 | - | opsional |
| `i2v` Foto ke Video | 0-10 | - | opsional |
| `r2v` Referensi Multi | 0-10 | opsional maks 15 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 480p | - | tidak |

### `wan-3-0-omni-30s-v8` — Wan 3.0 Omni 30s · V8 (SEDANG TIDAK TERSEDIA)
Wan 3.0 Omni durasi 5–30 detik, 480p / 720p / 1080p (1080p maks 15 detik). Pilih mode: Teks ke Video, Foto ke Video (1 foto awal), atau Referensi Multi (hingga 10 foto + video acuan maks 15 detik). Pakai video acuan = durasi maks 15 detik. Tanpa audio. Harga mengikuti resolusi & durasi.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9. resolution: 480p (bawaan 480p). Batas waktu 100 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-10 | - | opsional |
| `i2v` Foto ke Video | 0-10 | - | opsional |
| `r2v` Referensi Multi | 0-10 | opsional maks 15 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 480p | - | tidak |

### `wan-3-0-hindia-15s-v8` — Wan 3.0 Hindia 15s · V8 (SEDANG TIDAK TERSEDIA)
Edit video Wan 3.0: kirim 1 video acuan (di bawah 15 detik, minimal 720p; lebih panjang dipotong otomatis) + minimal 1 foto referensi (hingga 9) untuk ganti karakter, gaya, atau suasana. Hasil 15 detik (resolusi sesuai pilihan yang tersedia).
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9. resolution: 480p (bawaan 480p). Batas waktu 100 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Acuan (wajib, di bawah 15 detik, minimal 720p; bisa link TikTok / YouTube  | 1-9 | wajib maks 15 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 480p | - | tidak |

### `minimax-h3-v2-20s-v8` — MiniMax H3 V2 (20s) · V8 (SEDANG TIDAK TERSEDIA)
MiniMax H3 V2 durasi 5 / 10 / 15 / 20 detik, 480p / 768p / 1080p. Pilih mode: Teks ke Video, Foto ke Video (1 foto), Frame Awal-Akhir (2 foto), atau Referensi Multi (hingga 9 foto + video acuan). Video acuan total maks 20 detik (di atas 720p dikecilkan otomatis). Tanpa audio. Harga mengikuti resolus
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9. resolution: 480p, 768p, 1080p (bawaan 768p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-9 | - | opsional |
| `i2v` Foto ke Video | 0-9 | - | opsional |
| `f2f` Frame Awal-Akhir | 0-9 | - | opsional |
| `r2v` Referensi Multi | 0-9 | opsional maks 20 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 768p | - | tidak |

### `seedance-2-5-max-30s-v8` — Seedance 2.5 Max (30s) · V8 (SEDANG TIDAK TERSEDIA)
Seedance 2.5 Max durasi 15 / 30 detik, 720p, dengan audio. Pilih mode: Teks ke Video, atau Referensi Multi (hingga 5 foto + 1 video acuan maks 15 detik). Harga mengikuti durasi.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-5 | - | opsional |
| `r2v` Referensi Multi | 0-5 | opsional maks 15 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 720p | - | tidak |

### `kling-3-0-11s-v8` — Kling 3.0 (11s) · V8 (SEDANG TIDAK TERSEDIA)
Kling 3.0: teks ke video (prompt saja) atau foto ke video (1 foto + prompt), 11 detik, 720p, tanpa audio.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 11 dtk | 720p | - | tidak |

### `kling-2-6-10s-v8` — Kling 2.6 (10s) · V8 (SEDANG TIDAK TERSEDIA)
Kling 2.6: gerakan lebih natural & detail lebih rapi. Teks ke video (prompt saja) atau foto ke video (1 foto + prompt), 10 detik, 720p / 1080p, tanpa audio.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p, 1080p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 720p | - | tidak |

### `kling-2-5-turbo-10s-v8` — Kling 2.5 Turbo (10s) · V8 (SEDANG TIDAK TERSEDIA)
Kling 2.5 Turbo: cepat & hemat. Teks ke video (prompt saja) atau foto ke video (1 foto + prompt), 10 detik, 720p / 1080p, tanpa audio.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p, 1080p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 720p | - | tidak |

### `motion-control-30s-v8` — Motion Control 30s · V8 (SEDANG TIDAK TERSEDIA)
Motion control hingga 30 detik, 480p / 720p: 1 foto karakter digerakkan mengikuti gerakan, pose, dan ekspresi dari 1 video gerakan (2–30 detik). Durasi hasil mengikuti video. Prompt opsional. Harga mengikuti resolusi.
Tagihan: per video, harga tetap. resolution: 480p, 720p (bawaan 480p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (2–30 detik) · satu adegan tanpa potongan (hasil berhent | 1 | wajib maks 30 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | 480p | - | tidak |

### `mc-hd-1080p-30s-v8` — MC HD+ 1080p (30s) · V8 (SEDANG TIDAK TERSEDIA)
Motion control Full HD 1080p hingga 30 detik: 1 foto karakter digerakkan mengikuti gerakan, pose, dan ekspresi dari 1 video gerakan (2–30 detik). Durasi hasil mengikuti video. Prompt opsional.
Tagihan: per video, harga tetap. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (2–30 detik) · satu adegan tanpa potongan (hasil berhent | 1 | wajib maks 30 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | - | - | tidak |

### `kling-mc-2-6-std-v8` — Kling MC 2.6 Std · V8 (SEDANG TIDAK TERSEDIA)
Kling Motion Control 2.6 Std 720p: 1 foto karakter digerakkan mengikuti gerakan, pose, dan ekspresi dari 1 video gerakan (2–30 detik). Durasi hasil mengikuti video. Prompt opsional.
Tagihan: per video, harga tetap. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (2–30 detik) · satu adegan tanpa potongan (hasil berhent | 1 | wajib maks 30 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | - | - | tidak |

### `wan-3-0-30s-v8` — Wan 3.0 (30s) · V8 (tersedia)
Wan 3.0 480p / 720p. Teks ke Video, Foto ke Video, Frame Awal-Akhir = 30 detik. Referensi Multi (hingga 9 foto + video acuan maks 15 detik) = 5–30 detik (pakai video acuan maks 15 detik). Tanpa audio. Harga flat mengikuti resolusi.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9. resolution: 480p, 720p (bawaan 480p). Batas waktu 100 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-9 | - | opsional |
| `i2v` Foto ke Video | 0-9 | - | opsional |
| `f2f` Frame Awal-Akhir | 0-9 | - | opsional |
| `r2v` Referensi Multi | 0-9 | opsional maks 15 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 480p | 7.300 | ya |
| 10 dtk | 480p | 7.300 | ya |
| 15 dtk | 480p | 7.300 | ya |
| 20 dtk | 480p | 7.300 | ya |
| 25 dtk | 480p | 7.300 | ya |
| 30 dtk | 480p | 7.300 | ya |
| 5 dtk | 720p | 9.750 | ya |
| 10 dtk | 720p | 9.750 | ya |
| 15 dtk | 720p | 9.750 | ya |
| 20 dtk | 720p | 9.750 | ya |
| 25 dtk | 720p | 9.750 | ya |
| 30 dtk | 720p | 9.750 | ya |

### `wan-3-0-prime-30s-v8` — Wan 3.0 Prime (30s) · V8 (tersedia)
Wan 3.0 Prime durasi 30 detik, 480p / 720p: teks ke video, 1 foto awal, atau 2 foto (frame awal + akhir). Tanpa audio. Harga flat mengikuti resolusi.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9. resolution: 480p, 720p (bawaan 480p). Batas waktu 100 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-2 | - | opsional |
| `i2v` Foto ke Video | 0-2 | - | opsional |
| `f2f` Frame Awal-Akhir | 0-2 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | 480p | 6.750 | ya |
| 30 dtk | 720p | 9.800 | ya |

### `kling-4-0-20s-v8` — Kling 4.0 (20s) · V8 (SEDANG TIDAK TERSEDIA)
Kling 4.0 720p. Teks ke Video, Foto ke Video, Frame Awal-Akhir = 20 detik. Referensi Multi (1–10 foto) = 5 / 10 / 15 detik. Tanpa audio. Harga flat.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9. resolution: 720p (bawaan 720p). Batas waktu 100 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-10 | - | opsional |
| `i2v` Foto ke Video | 0-10 | - | opsional |
| `f2f` Frame Awal-Akhir | 0-10 | - | opsional |
| `r2v` Referensi Multi | 0-10 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 20 dtk | 720p | - | tidak |

### `seedance-2-5-pro-30s-v8` — Seedance 2.5 Pro (30s) · V8 (tersedia)
Seedance 2.5 Pro 480p / 720p, durasi 5–30 detik + audio otomatis. Mode: Teks ke Video, Foto ke Video, Frame Awal-Akhir (2 foto), atau Referensi Multi (hingga 30 foto). Harga sama untuk 5–15 detik dan untuk 20–30 detik.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1, 4:3, 3:4, 21:9. resolution: 480p, 720p (bawaan 480p). Batas waktu 100 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-30 | - | opsional |
| `i2v` Foto ke Video | 0-30 | - | opsional |
| `f2f` Frame Awal-Akhir | 0-30 | - | opsional |
| `r2v` Referensi Multi | 0-30 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 480p | 12.750 | ya |
| 10 dtk | 480p | 12.750 | ya |
| 15 dtk | 480p | 12.750 | ya |
| 20 dtk | 480p | 21.800 | ya |
| 25 dtk | 480p | 21.800 | ya |
| 30 dtk | 480p | 21.800 | ya |
| 5 dtk | 720p | 23.200 | ya |
| 10 dtk | 720p | 23.200 | ya |
| 15 dtk | 720p | 23.200 | ya |
| 20 dtk | 720p | 43.500 | ya |
| 25 dtk | 720p | 43.500 | ya |
| 30 dtk | 720p | 43.500 | ya |

### `seedance-2-5-draft-30s-v8` — Seedance 2.5 Draft (30s) · V8 (tersedia)
Seedance 2.5 Draft 480p, durasi 5–30 detik + audio otomatis. Mode: Teks ke Video, Foto ke Video, Frame Awal-Akhir (2 foto), atau Referensi Multi (hingga 30 foto). Harga sama untuk 5–15 detik dan untuk 20–30 detik.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1, 4:3, 3:4, 21:9. resolution: 480p (bawaan 480p). Batas waktu 100 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-30 | - | opsional |
| `i2v` Foto ke Video | 0-30 | - | opsional |
| `f2f` Frame Awal-Akhir | 0-30 | - | opsional |
| `r2v` Referensi Multi | 0-30 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 480p | 12.000 | ya |
| 10 dtk | 480p | 12.000 | ya |
| 15 dtk | 480p | 12.000 | ya |
| 20 dtk | 480p | 20.500 | ya |
| 25 dtk | 480p | 20.500 | ya |
| 30 dtk | 480p | 20.500 | ya |

### `seedance-2-5-flash-30s-v8` — Seedance 2.5 Flash (30s) · V8 (tersedia)
Seedance 2.5 Flash 480p / 720p, durasi 5–30 detik + audio otomatis. Mode: Teks ke Video, Foto ke Video, Frame Awal-Akhir (2 foto), atau Referensi Multi (hingga 10 foto + 1 video acuan, tidak lebih panjang dari durasi hasil). Harga sama untuk 5–15 detik dan untuk 20–30 detik; pakai video acuan = tari
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1, 4:3, 3:4, 21:9. resolution: 480p, 720p (bawaan 480p). Batas waktu 100 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-10 | - | opsional |
| `i2v` Foto ke Video | 0-10 | - | opsional |
| `f2f` Frame Awal-Akhir | 0-10 | - | opsional |
| `r2v` Referensi Multi | 0-10 | opsional maks 30 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 480p | 9.750 | ya |
| 10 dtk | 480p | 9.750 | ya |
| 15 dtk | 480p | 9.750 | ya |
| 20 dtk | 480p | 17.200 | ya |
| 25 dtk | 480p | 17.200 | ya |
| 30 dtk | 480p | 17.200 | ya |
| 5 dtk | 720p | 18.000 | ya |
| 10 dtk | 720p | 18.000 | ya |
| 15 dtk | 720p | 18.000 | ya |
| 20 dtk | 720p | 33.000 | ya |
| 25 dtk | 720p | 33.000 | ya |
| 30 dtk | 720p | 33.000 | ya |

### `wan-3-0-x-30s-v8` — Wan 3.0 X (30s) · V8 (SEDANG TIDAK TERSEDIA)
Wan 3.0 X 480p, durasi 5–30 detik. Mode: Teks ke Video, Foto ke Video, Frame Awal-Akhir (2 foto), atau Referensi Multi (hingga 10 foto). Harga sama untuk 5–15 detik dan untuk 20–30 detik.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1, 4:3, 3:4. resolution: 480p (bawaan 480p). Batas waktu 100 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-10 | - | opsional |
| `i2v` Foto ke Video | 0-10 | - | opsional |
| `f2f` Frame Awal-Akhir | 0-10 | - | opsional |
| `r2v` Referensi Multi | 0-10 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 480p | - | tidak |

### `happywan-standard-45s-v8` — HappyWan Standard (45s) · V8 (tersedia)
HappyWan Standard 480p / 720p / 1080p, durasi 5–45 detik. Mode: Teks ke Video, Foto ke Video, Frame Awal-Akhir (2 foto), atau Referensi Multi (hingga 50 foto + 1 video acuan maks 45 detik). Harga mengikuti durasi & resolusi; pakai video acuan = tarif per detik x (detik hasil + detik video acuan).
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1, 4:3, 3:4, 21:9. resolution: 480p, 720p, 1080p (bawaan 480p). Batas waktu 100 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-50 | - | opsional |
| `i2v` Foto ke Video | 0-50 | - | opsional |
| `f2f` Frame Awal-Akhir | 0-50 | - | opsional |
| `r2v` Referensi Multi | 0-50 | opsional maks 45 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 480p | 2.200 | ya |
| 10 dtk | 480p | 4.400 | ya |
| 15 dtk | 480p | 6.600 | ya |
| 20 dtk | 480p | 8.700 | ya |
| 25 dtk | 480p | 10.900 | ya |
| 30 dtk | 480p | 13.100 | ya |
| 35 dtk | 480p | 15.300 | ya |
| 40 dtk | 480p | 17.400 | ya |
| 45 dtk | 480p | 19.600 | ya |
| 5 dtk | 720p | 4.600 | ya |
| 10 dtk | 720p | 9.100 | ya |
| 15 dtk | 720p | 13.700 | ya |
| 20 dtk | 720p | 18.100 | ya |
| 25 dtk | 720p | 22.700 | ya |
| 30 dtk | 720p | 27.200 | ya |
| 35 dtk | 720p | 31.700 | ya |
| 40 dtk | 720p | 36.300 | ya |
| 45 dtk | 720p | 40.800 | ya |
| 5 dtk | 1080p | 9.000 | ya |
| 10 dtk | 1080p | 17.800 | ya |
| 15 dtk | 1080p | 26.700 | ya |
| 20 dtk | 1080p | 35.600 | ya |
| 25 dtk | 1080p | 44.500 | ya |
| 30 dtk | 1080p | 53.300 | ya |
| 35 dtk | 1080p | 62.200 | ya |
| 40 dtk | 1080p | 71.200 | ya |
| 45 dtk | 1080p | 80.000 | ya |

### `happywan-prime-45s-v8` — HappyWan Prime (45s) · V8 (tersedia)
HappyWan Prime (kualitas lebih tinggi) 480p / 720p / 1080p, durasi 5–45 detik. Mode: Teks ke Video, Foto ke Video, Frame Awal-Akhir (2 foto), atau Referensi Multi (hingga 50 foto + 1 video acuan maks 45 detik). Harga mengikuti durasi & resolusi; pakai video acuan = tarif per detik x (detik hasil + d
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1, 4:3, 3:4, 21:9. resolution: 480p, 720p, 1080p (bawaan 480p). Batas waktu 100 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-50 | - | opsional |
| `i2v` Foto ke Video | 0-50 | - | opsional |
| `f2f` Frame Awal-Akhir | 0-50 | - | opsional |
| `r2v` Referensi Multi | 0-50 | opsional maks 45 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 480p | 2.800 | ya |
| 10 dtk | 480p | 5.600 | ya |
| 15 dtk | 480p | 8.400 | ya |
| 20 dtk | 480p | 11.100 | ya |
| 25 dtk | 480p | 13.900 | ya |
| 30 dtk | 480p | 16.700 | ya |
| 35 dtk | 480p | 19.500 | ya |
| 40 dtk | 480p | 22.200 | ya |
| 45 dtk | 480p | 25.000 | ya |
| 5 dtk | 720p | 6.300 | ya |
| 10 dtk | 720p | 12.600 | ya |
| 15 dtk | 720p | 18.800 | ya |
| 20 dtk | 720p | 25.000 | ya |
| 25 dtk | 720p | 31.300 | ya |
| 30 dtk | 720p | 37.500 | ya |
| 35 dtk | 720p | 43.800 | ya |
| 40 dtk | 720p | 50.000 | ya |
| 45 dtk | 720p | 56.300 | ya |
| 5 dtk | 1080p | 12.700 | ya |
| 10 dtk | 1080p | 25.400 | ya |
| 15 dtk | 1080p | 38.100 | ya |
| 20 dtk | 1080p | 50.800 | ya |
| 25 dtk | 1080p | 63.400 | ya |
| 30 dtk | 1080p | 76.100 | ya |
| 35 dtk | 1080p | 88.800 | ya |
| 40 dtk | 1080p | 101.500 | ya |
| 45 dtk | 1080p | 114.100 | ya |

### `video-upscaler-hd-v8` — Video Upscaler HD · V8 (SEDANG TIDAK TERSEDIA)
Jernihkan video buram / resolusi rendah jadi 720p, 1080p, atau 2K tanpa mengubah isi & gerakannya. Kirim 1 video (maks 30 detik), tanpa prompt. Harga flat per video mengikuti resolusi hasil.
Tagihan: per video, harga tetap. resolution: 720p, 1080p, 2k (bawaan 1080p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video yang Mau Dijernihkan (maks 30 detik) | - | wajib maks 30 dtk | tidak dipakai |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | 1080p | - | tidak |

### `video-upscaler-v13` — Video Upscaler · V13 (tersedia)
Jernihkan video buram jadi HD sampai 4K: detail wajah, kulit & tekstur kembali, isi & gerakan video tetap sama. Kirim 1 video (maks 60 detik), tanpa prompt. Harga per detik video, mengikuti resolusi hasil.
Tagihan: PER DETIK video yang dikirim (dibulatkan ke bawah, minimal 1 detik) x tarif resolusi di tabel. Contoh: video 12 detik = 12 x tarif. resolution: 1080p, 2k, 4k (bawaan 1080p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video yang Mau Dijernihkan (maks 60 detik) | - | wajib maks 60 dtk | tidak dipakai |

| resolution | tarif per detik video (Kredit) | tersedia |
|---|---|---|
| 1080p | 170 | ya |
| 2k | 350 | ya |
| 4k | 700 | ya |

### `veo-3-1-lite-v7` — Veo 3.1 Lite · V7 (tersedia)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9. resolution: 1080p (bawaan 1080p). Batas waktu 35 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 8 dtk | 1080p | 1.150 | ya |

### `omni-flash-v7` — Omni Flash · V7 (tersedia)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9. resolution: 720p (bawaan 720p). Batas waktu 35 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 720p | 400 | ya |
| 15 dtk | 720p | 500 | ya |

### `wan-3-0-video-v1` — Wan 3.0 Video · V1 (SEDANG TIDAK TERSEDIA)
Wan 3.0: gerak halus & audio tersinkron. Mode: Teks ke Video (prompt saja), Foto ke Video (1 foto), atau Foto + Video Acuan (1–10 foto + 1 video, gerakan ikut video; foto = acuan karakter/gaya, bukan untuk ganti wajah persis). 720p 10 detik / 480p 15 detik.
Tagihan: per video, harga tetap. aspect_ratio: auto, 9:16, 16:9, 1:1. resolution: 720p, 480p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video (aspect_ratio: 9:16, 16:9, 1:1) | 0-10 | - | opsional |
| `i2v` Foto ke Video (aspect_ratio: auto) | 0-10 | - | opsional |
| `ref` Foto + Video Acuan (aspect_ratio: auto) | 0-10 | wajib maks 10 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 720p | - | tidak |

### `wan-3-0-prime-v1` — Wan 3.0 Prime (14s) · V1 (SEDANG TIDAK TERSEDIA)
Wan 3.0 Prime: versi cepat Wan 3.0. Teks ke video (prompt saja) atau foto ke video (1 foto + prompt). 480p 14 detik.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 480p (bawaan 480p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 14 dtk | 480p | - | tidak |

### `wan-motion-15s-v11` — Wan Motion 15s (Lemot) · V11 (tersedia)

Tagihan: per video, harga tetap. Batas waktu 190 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (15s) · satu adegan tanpa potongan (hasil berhenti di pe | 1 | wajib maks 15 dtk | tidak dipakai |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | - | 1.500 | ya |

### `grok-1-5-r1` — Grok 1.5 · R1 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1, 3:2, 2:3. resolution: 480p, 720p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 6 dtk | 720p | - | tidak |

### `grok-1-5-video` — Grok 1.5 Video (tersedia)

Tagihan: per video, harga PERKIRAAN (ditahan saat order, biaya akhir dari pemakaian nyata). aspect_ratio: auto, 16:9, 9:16, 1:1. resolution: 480p, 720p (bawaan 720p). Batas waktu 45 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 480p | ±2.590 | ya |
| 15 dtk | 480p | ±3.885 | ya |
| 10 dtk | 720p | ±4.856 | ya |
| 15 dtk | 720p | ±7.285 | ya |
- Harga perkiraan: saldo ditahan saat order, biaya akhir dari pemakaian nyata; kelebihan kembali otomatis, kekurangan (jarang) dipotong.

### `grok-1-5-lite-v6` — Grok 1.5 Lite · V6 (tersedia)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1, 3:2, 2:3. resolution: 480p, 720p, 1080p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `normal` Normal | 0-1 | - | opsional |
| `custom` Custom | 0-1 | - | opsional |
| `extremely-crazy` Fun | 0-1 | - | opsional |
| `extremely-spicy-or-crazy` Spicy | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 6 dtk | 480p | 450 | ya |
| 10 dtk | 480p | 750 | ya |
| 15 dtk | 480p | 1.000 | ya |
| 6 dtk | 720p | 600 | ya |
| 10 dtk | 720p | 1.000 | ya |
| 15 dtk | 720p | 1.450 | ya |
| 6 dtk | 1080p | 1.700 | ya |
| 10 dtk | 1080p | 2.850 | ya |
| 15 dtk | 1080p | 4.250 | ya |

### `grok-lower-v6` — Grok Lower Video · V6 (tersedia)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1, 3:2, 2:3. resolution: 720p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `normal` Normal | 0-5 | - | opsional |
| `custom` Custom | 0-5 | - | opsional |
| `extremely-crazy` Fun | 0-5 | - | opsional |
| `extremely-spicy-or-crazy` Spicy | 0-5 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 720p | 3.150 | ya |

### `minimax-h3-video` — Minimax H3 Video (tersedia)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16, 1:1. resolution: 480p, 768p (bawaan 768p). Batas waktu 45 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 480p | 1.375 | ya |
| 10 dtk | 480p | 2.750 | ya |
| 15 dtk | 480p | 4.125 | ya |
| 5 dtk | 768p | 2.125 | ya |
| 10 dtk | 768p | 4.250 | ya |
| 15 dtk | 768p | 6.375 | ya |

### `minimax-h3-video-v1` — MiniMax H3 Video (15s) · V1 (SEDANG TIDAK TERSEDIA)
MiniMax H3: kualitas puncak keluarga H3. Teks ke video (prompt saja) atau foto ke video (1 foto + prompt). 768p 12 detik / 480p 15 detik, tanpa audio.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 768p, 480p (bawaan 768p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 12 dtk | 768p | - | tidak |

### `minimax-h3-1080p-15s-v5` — Minimax H3 1080p (15s) · V5 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 1080p (bawaan 1080p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 1080p | - | tidak |

### `minimax-h3-720p-30s-v5` — Minimax H3 720p (30s) · V5 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | 720p | - | tidak |

### `wan-3-720p-30s-v5` — Wan 3 720p (30s) · V5 (SEDANG TIDAK TERSEDIA)
Video Wan 3 720p durasi 30 detik dalam satu render utuh, lengkap dengan audio. Dari prompt saja atau + 1 foto sebagai frame awal.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | 720p | - | tidak |

### `kling-4-20s-v5` — Kling 4 (20s) · V5 (tersedia)
Video Kling 4 720p durasi 20 detik dalam satu render utuh, lengkap dengan audio. Dari prompt saja atau + 1 foto sebagai frame awal.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 20 dtk | 720p | 6.750 | ya |

### `wan-3-r2v-720p-30s-v5` — Wan 3 R2V 720p (30s) · V5 (SEDANG TIDAK TERSEDIA)
Referensi ke video Wan 3 720p durasi 30 detik: gabungkan karakter, objek, dan latar dari hingga 9 foto, bisa ditambah 1 video acuan gerakan.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `r2v` Referensi Multi | 0-9 | opsional maks 30 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | 720p | - | tidak |

### `kling-4-r2v-15s-v5` — Kling 4 R2V (15s) · V5 (tersedia)
Referensi ke video Kling 4 720p durasi 15 detik: gabungkan karakter, objek, dan latar dari 1–10 foto (sebut @Image1, @Image2 di prompt), bisa ditambah 1 video acuan.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `r2v` Referensi Multi | 1-10 | opsional maks 15 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 720p | 6.750 | ya |

### `seedance-2-5-15s-v5` — Seedance 2.5 (15s) · V5 (SEDANG TIDAK TERSEDIA)
Video Seedance 2.5 durasi 15 detik kualitas Full HD, lengkap dengan audio, dari 1 foto + prompt. Foto jangan berisi wajah orang (ditolak server AI).
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 1080p (bawaan 1080p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 1080p | - | tidak |

### `seedance-2-15s-v5` — Seedance 2 (15s) · V5 (tersedia)
Video Seedance 2 durasi 15 detik, lengkap dengan audio, dari 1 foto + prompt.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 720p | 4.150 | ya |

### `kling-4-0-15s-v5` — Kling 4.0 720p (15s) · V5 (tersedia)
Video Kling 4.0 durasi 15 detik, lengkap dengan audio, dari 1 foto + prompt.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 720p | 6.000 | ya |

### `kling-2-1-pro-10s-v5` — Kling 2.1 Pro (10s) · V5 (tersedia)
Video Kling 2.1 Pro durasi 10 detik dari 1 foto + prompt (tanpa audio).
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 720p | 4.150 | ya |

### `kling-2-5-turbo-10s-v5` — Kling 2.5 Turbo (10s) · V5 (tersedia)
Video Kling 2.5 Turbo durasi 10 detik dari 1 foto + prompt (tanpa audio). Rasio video mengikuti foto.
Tagihan: per video, harga tetap. aspect_ratio: 9:16. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 720p | 4.150 | ya |

### `grok-imagine-1-5-15s-v5` — Grok Imagine 1.5 (15s) · V5 (SEDANG TIDAK TERSEDIA)
Video Grok Imagine 1.5 durasi 15 detik, lengkap dengan audio, dari 1 foto + prompt. Rasio video mengikuti foto.
Tagihan: per video, harga tetap. aspect_ratio: 9:16. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 720p | - | tidak |

### `kling-3-0-10s-v5` — Kling 3.0 720p (10s) · V5 (SEDANG TIDAK TERSEDIA)
Video Kling 3.0 durasi 10 detik, lengkap dengan audio, dari 1 foto + prompt. Rasio video mengikuti foto.
Tagihan: per video, harga tetap. aspect_ratio: 9:16. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 720p | - | tidak |

### `kling-3-0-15s-v5` — Kling 3.0 720p (15s) · V5 (SEDANG TIDAK TERSEDIA)
Video Kling 3.0 durasi 15 detik, lengkap dengan audio, dari 1 foto + prompt. Rasio video mengikuti foto.
Tagihan: per video, harga tetap. aspect_ratio: 9:16. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 720p | - | tidak |

### `hailuo-2-3-std-10s-v5` — Hailuo 2.3 Std (10s) · V5 (SEDANG TIDAK TERSEDIA)
Video Hailuo 2.3 Standar durasi 10 detik, lengkap dengan audio, dari 1 foto + prompt. Rasio video mengikuti foto.
Tagihan: per video, harga tetap. aspect_ratio: 9:16. resolution: 768p (bawaan 768p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 768p | - | tidak |

### `hailuo-2-3-pro-10s-v5` — Hailuo 2.3 Pro (10s) · V5 (SEDANG TIDAK TERSEDIA)
Video Hailuo 2.3 Pro durasi 10 detik, lengkap dengan audio, dari 1 foto + prompt. Rasio video mengikuti foto.
Tagihan: per video, harga tetap. aspect_ratio: 9:16. resolution: 768p (bawaan 768p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 768p | - | tidak |

### `ltx-2-3-10s-v5` — LTX 2.3 1080p (10s) · V5 (SEDANG TIDAK TERSEDIA)
Video LTX 2.3 Full HD 1080p durasi 10 detik, lengkap dengan audio, dari 1 foto + prompt. Rasio video mengikuti foto.
Tagihan: per video, harga tetap. aspect_ratio: 9:16. resolution: 1080p (bawaan 1080p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 1080p | - | tidak |

### `ltx-2-5-pro-10s-v5` — LTX 2.5 Pro 1080p (10s) · V5 (SEDANG TIDAK TERSEDIA)
Video LTX 2.5 Pro Full HD 1080p durasi 10 detik, lengkap dengan audio, dari 1 foto + prompt. Rasio video mengikuti foto.
Tagihan: per video, harga tetap. aspect_ratio: 9:16. resolution: 1080p (bawaan 1080p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 1080p | - | tidak |

### `ltx-2-5-fast-10s-v5` — LTX 2.5 Fast 1080p (10s) · V5 (SEDANG TIDAK TERSEDIA)
Video LTX 2.5 Fast Full HD 1080p durasi 10 detik, lengkap dengan audio, dari 1 foto + prompt. Rasio video mengikuti foto.
Tagihan: per video, harga tetap. aspect_ratio: 9:16. resolution: 1080p (bawaan 1080p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 1080p | - | tidak |

### `happyhorse-1-1` — HappyHorse 1.1 (tersedia)

Tagihan: per video, harga PERKIRAAN (ditahan saat order, biaya akhir dari pemakaian nyata). aspect_ratio: 16:9, 9:16, 1:1, 4:3, 3:4. resolution: 480p, 720p, 1080p (bawaan 480p). Batas waktu 45 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-3 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 480p | ±5.396 | ya |
| 10 dtk | 480p | ±10.792 | ya |
| 15 dtk | 480p | ±16.188 | ya |
| 5 dtk | 720p | ±10.792 | ya |
| 10 dtk | 720p | ±21.584 | ya |
| 15 dtk | 720p | ±32.376 | ya |
| 5 dtk | 1080p | ±13.490 | ya |
| 10 dtk | 1080p | ±26.980 | ya |
| 15 dtk | 1080p | ±40.470 | ya |
- Harga perkiraan: saldo ditahan saat order, biaya akhir dari pemakaian nyata; kelebihan kembali otomatis, kekurangan (jarang) dipotong.

### `agnes-video-2-5` — Agnes Video 2.5 (tersedia)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16, 1:1. Batas waktu 45 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | - | 1.875 | ya |
| 10 dtk | - | 3.750 | ya |
| 12 dtk | - | 4.500 | ya |

### `veo-3-1-fast-v6` — Veo 3.1 Fast · V6 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16, 1:1. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | - | - | tidak |

### `betamotion-1080p-pro` — BetaMotion 1080p Pro (30s) · V5 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (Maks 30s) · satu adegan tanpa potongan (hasil berhenti  | 1 | wajib maks 30 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | - | - | tidak |

### `betamotion-1080p-plus` — BetaMotion 1080p Plus (30s) · V5 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (Maks 30s) · satu adegan tanpa potongan (hasil berhenti  | 1 | wajib maks 30 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | - | - | tidak |

### `motion-pro-3-0-30s-v9` — Motion Pro 3.0 (30s) · V9 (SEDANG TIDAK TERSEDIA)
Motion control kelas Pro: hasil 1080p Full HD + audio. Maks 30 detik, proses ±10–35 menit.
Tagihan: per video, harga tetap. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (Maks 30s) · satu adegan tanpa potongan (hasil berhenti  | 1 | wajib maks 30 dtk | tidak dipakai |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | - | - | tidak |

### `motion-pro-2-6-v9` — Motion Pro 2.6 · V9 (SEDANG TIDAK TERSEDIA)
Motion control kelas Pro: hasil 1080p Full HD, gerakan halus. Maks 15 detik, proses ±3–15 menit.
Tagihan: per video, harga tetap. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (Maks 15s) · satu adegan tanpa potongan (hasil berhenti  | 1 | wajib maks 15 dtk | tidak dipakai |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | - | - | tidak |

### `kling-2-6-pro-30s-v5` — Kling 2.6 Pro (30s) Lemot · V5 (tersedia)

Tagihan: per video, harga tetap. Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (Maks 30s) · satu adegan tanpa potongan (hasil berhenti  | 1 | wajib maks 30 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | - | 3.000 | ya |

### `minimax-h3-video-ref-15s-v5` — Minimax H3 Video Ref (15s) · V5 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi (Maks 15s, bisa link TikTok / YouTube) · satu adegan tanpa poton | 1 | wajib maks 15 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | - | - | tidak |

### `mc-kling-2-6-std-30s-v1` — MC Kling 2.6 STD (30s) · V1 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (Maks 30s) · satu adegan tanpa potongan (hasil berhenti  | 1 | wajib maks 30 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | - | - | tidak |

### `mc-kling-2-6-pro-30s-v1` — MC Kling 2.6 PRO (30s) · V1 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (Maks 30s) · satu adegan tanpa potongan (hasil berhenti  | 1 | wajib maks 30 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | - | - | tidak |

### `mc-kling-3-0-std-30s-v1` — MC Kling 3.0 STD (30s) · V1 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (Maks 30s) · satu adegan tanpa potongan (hasil berhenti  | 1 | wajib maks 30 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | - | - | tidak |

### `mc-kling-3-0-pro-30s-v1` — MC Kling 3.0 PRO (30s) · V1 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (Maks 30s) · satu adegan tanpa potongan (hasil berhenti  | 1 | wajib maks 30 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | - | - | tidak |

### `kling-o3-pro-fhd-10s-v1` — Kling O3 Pro FHD (10s) · V1 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16, 1:1. resolution: 1080p (bawaan 1080p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 1080p | - | tidak |

### `kling-3-0-turbo-fast-13s-v1` — Kling 3.0 Turbo Fast (13s) · V1 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16, 1:1. resolution: 720p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 13 dtk | 720p | - | tidak |

### `grok-imagine-video-10s-v1` — Grok Imagine Video (10s) · V1 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: auto. resolution: 720p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 720p | - | tidak |

### `wan-3-0-hindia-15s-v1` — Wan 3.0 Hindia 15s · V1 (SEDANG TIDAK TERSEDIA)
Edit video Wan 3.0: ganti karakter, objek, atau suasana di video acuan (wajib, maks 15 detik) pakai hingga 10 foto referensi. 1080p, durasi mengikuti video acuan.
Tagihan: per video, harga tetap. aspect_ratio: Auto. resolution: 1080p (bawaan 1080p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Acuan (wajib, maks 15 detik; bisa link TikTok / YouTube / .mp4) | 0-10 | wajib maks 15 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 1080p | - | tidak |

### `kling-4-0-v1` — Kling 4.0 · V1 (SEDANG TIDAK TERSEDIA)
Referensi ke video Kling 4.0: gabungkan karakter, objek, dan latar dari 1–10 foto jadi satu video sinematik 15 atau 30 detik, 1080p. Prompt bisa bahasa apa saja.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1, 21:9. resolution: 1080p (bawaan 1080p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1-10 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 1080p | - | tidak |

### `omni-flash-10s-v1` — Omni Flash (10s) · V1 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16. resolution: 720p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 720p | - | tidak |

### `happy-horse-1-1-10s-v1` — Happy Horse 1.1 (10s) · V1 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16, 1:1, 4:3, 3:4, 21:9, 9:21, 5:4, 4:5. resolution: 720p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 720p | - | tidak |

### `happy-horse-10s-v1` — Happy Horse (10s) · V1 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16, 1:1, 4:3, 3:4. resolution: 720p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 720p | - | tidak |

### `kling-v3-standard-9s-v1` — Kling V3 Standard (9s) · V1 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16, 1:1. resolution: 720p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 9 dtk | 720p | - | tidak |

### `grok-1-5-1080p-15s-v5` — Grok 1.5 1080p (15s) · V5 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 1080p (bawaan 1080p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 1080p | - | tidak |

### `grok-1-5-720p-15s-v5` — Grok 1.5 720p (15s) · V5 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 720p | - | tidak |

### `grok-2-0-video-15s-v5` — Grok 2.0 Video (15s) · V5 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 720p | - | tidak |

### `grok-2-0-video-30s-v5` — Grok 2.0 Video (30s) · V5 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | 720p | - | tidak |

### `seedance-2-5-30s-v5` — Seedance 2.5 (30s) · V5 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | 720p | - | tidak |

### `minimax-lipsync-pro-30s-v5` — Minimax LipSync Pro (30s) · V5 (SEDANG TIDAK TERSEDIA)
Foto wajah jadi video bicara/bernyanyi mengikuti suara hingga 30 detik, ekspresi & gerak kepala natural, bisa diarahkan dengan prompt. Wajah, baju & latar tetap seperti foto.
Tagihan: per video, harga tetap. aspect_ratio: Original. resolution: 720p (bawaan 720p). Batas waktu 120 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` File Suara / Audio / Video Lagu (Maks 30 detik, harga tetap per video) | 1 | suara wajib maks 30 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 30 dtk | 720p | - | tidak |

### `kling-2-6-pro-motion-control-v2` — Kling 2.6 Pro (Motion Control) · V2 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (Maks 15s) · satu adegan tanpa potongan (hasil berhenti  | 1 | wajib maks 5 dtk | tidak dipakai |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | - | - | tidak |

### `kling-mc-3-0-pro-v2` — Kling MC 3.0 Pro · V2 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 9:16. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (Maks 15s) · satu adegan tanpa potongan (hasil berhenti  | 1 | wajib maks 5 dtk | tidak dipakai |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | - | - | tidak |

### `mc-hd-1080p-v2` — MC HD+ 1080p · V2 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 9:16. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video Referensi Gerakan (3–30 detik, maks 10 MB) · satu adegan tanpa potongan (h | 1 | wajib maks 5 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | - | - | tidak |

### `muller-lipsync` — Muller Lipsync (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: Original, 9:16, 16:9. Batas waktu 240 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` File Suara / Audio / Video Lagu (Maks 30s, biaya per detik, min. 5 detik) | 1 | wajib maks 60 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 60 dtk | - | - | tidak |

### `omni-flash-1-1-v10` — Omni Flash 1.1 · V10 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16, 1:1. resolution: 1080p (bawaan 1080p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 1080p | - | tidak |

### `veo-3-1-fast-v7` — Veo 3.1 Fast · V7 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16. resolution: 720p, 1080p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-2 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 8 dtk | 720p | - | tidak |

### `omni-flash-extend-v3` — Omni Flash Extend · V3 (tersedia)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9. resolution: 1080p (bawaan 1080p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video yang Mau Diperpanjang (maks 3 menit, +10 detik) | - | wajib maks 180 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | 1080p | 500 | ya |

### `omni-flash-extend-15-detik-v3` — Omni Flash Extend 15 Detik · V3 (tersedia)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9. resolution: 720p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video yang Mau Diperpanjang (maks 3 menit, +15 detik) | 0-1 | wajib maks 180 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 720p | 500 | ya |

### `seedance-2-5-kw-super-v3` — Seedance 2.5 KW Super · V3 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16. resolution: 720p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | - | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 20 dtk | 720p | - | tidak |

### `seedance-2-5-v3` — Seedance 2.5 · V3 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | - | - | tidak |

### `grok-1-5-grok-4-v12` — Grok 1.5 (Grok 4) · V12 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16, 1:1. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | - | - | tidak |

### `seedance-2-0-cheaper-v6` — Seedance 2.0 Cheaper · V6 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-4 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 720p | - | tidak |

### `minimax-h3-video-v2` — MiniMax H3 Video · V2 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 6 dtk | - | - | tidak |

### `seedance-2-0-mini-v2` — Seedance 2.0 Mini · V2 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | - | - | tidak |

### `kling-2-5-turbo-v2` — Kling 2.5 Turbo · V2 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | - | - | tidak |

### `kling-2-5-turbo-video-official-r2` — Kling 2.5 Turbo · R2 (SEDANG TIDAK TERSEDIA)
Kling 2.5 Turbo resmi: Standard 720p atau Pro 1080p, durasi 5/10 detik. Rasio mengikuti gambar input.
Tagihan: per video, harga tetap. resolution: 720p, 1080p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 720p | - | tidak |

### `kling-2-6-pro-video-v2` — Kling 2.6 Pro Video · V2 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | - | - | tidak |

### `kling-3-0-turbo-fast-v2` — Kling 3.0 Turbo Fast · V2 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | - | - | tidak |

### `kling-4-0-flash-v2` — Kling 4.0 Flash · V2 (SEDANG TIDAK TERSEDIA)
Kling 4.0 Flash: 1 foto jadi video 15 detik 720p bersuara. Rasio mengikuti gambar input.
Tagihan: per video, harga tetap. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | - | - | tidak |

### `kling-4-0-standar-v2` — Kling 4.0 Standar · V2 (SEDANG TIDAK TERSEDIA)
Kling 4.0 Standar: foto awal (+ foto akhir opsional) jadi video 10 detik 720p bersuara. Rasio mengikuti foto awal.
Tagihan: per video, harga tetap. Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 1-2 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 10 dtk | - | - | tidak |

### `grok-imagine-video-v2` — Grok Imagine Video · V2 (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16, 1:1, 3:2, 2:3. resolution: 480p, 720p, 1080p (bawaan 480p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-5 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 6 dtk | 480p | - | tidak |

### `kling-2-1-standard-premium` — Kling 2.1 Standard (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16, 1:1. Batas waktu 45 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | - | - | tidak |

### `kling-2-1-pro-premium` — Kling 2.1 Pro (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga tetap. aspect_ratio: 16:9, 9:16, 1:1. Batas waktu 45 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Teks / foto ke video | 0-1 | - | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | - | - | tidak |

### `seedance-2-5-30s-v8` — Seedance 2.5 30s · V8 (SEDANG TIDAK TERSEDIA)
Seedance 2.5 480p durasi 15 atau 30 detik + audio otomatis. Pilih mode: Teks ke Video, Foto ke Video, Referensi Multi (minimal 2 foto), atau Video ke Video (video acuan + minimal 1 foto). Pakai video acuan dikenai tarif lebih tinggi.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 480p (bawaan 480p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-9 | - | opsional |
| `i2v` Foto ke Video | 0-9 | - | opsional |
| `r2v` Referensi Multi | 0-9 | opsional maks 30 dtk | opsional |
| `v2v` Video ke Video | 0-9 | wajib maks 30 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 480p | - | tidak |

### `kling-4-v8` — Kling 4 · V8 (SEDANG TIDAK TERSEDIA)
Kling 4 durasi 15 / 25 detik, 720p / 1080p. Pilih mode: Teks ke Video, Foto ke Video, Frame Awal-Akhir, Referensi Multi (hingga 10 foto), atau Video ke Video (video acuan maks 15 detik, audio MP3 opsional). Harga mengikuti resolusi & durasi.
Tagihan: per video, harga tetap. aspect_ratio: 9:16, 16:9, 1:1. resolution: 720p, 1080p (bawaan 720p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-10 | - | opsional |
| `i2v` Foto ke Video | 0-10 | - | opsional |
| `f2f` Frame Awal-Akhir | 0-10 | - | opsional |
| `r2v` Referensi Multi | 0-10 | opsional maks 15 dtk | opsional |
| `v2v` Video ke Video | 0-10 | wajib maks 15 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 15 dtk | 720p | - | tidak |

### `wan-3-0-v14` — Wan 3.0 · V14 (SEDANG TIDAK TERSEDIA)
Wan 3.0 premium + suara otomatis. Pilih mode: Teks ke Video, Foto ke Video, Frame Awal-Akhir, Referensi Foto (hingga 9 foto), atau Video ke Video (ganti karakter di video dengan karakter dari foto; 1 video acuan maks 15 detik, durasi hasil = durasi acuan, tarif = detik acuan x 2). Tarif per detik vi
Tagihan: per video, harga tetap. aspect_ratio: auto, 16:9, 9:16, 1:1, 4:3, 3:4. resolution: 480p, 720p, 1080p (bawaan 480p). Batas waktu 60 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `t2v` Teks ke Video | 0-9 | - | opsional |
| `i2v` Foto ke Video | 0-9 | - | opsional |
| `f2f` Frame Awal-Akhir | 0-9 | - | opsional |
| `r2v` Referensi Foto | 0-9 | - | opsional |
| `v2v` Video ke Video | 0-9 | wajib maks 15 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 480p | - | tidak |

### `happyhorse-1-0-video-edit` — HappyHorse 1.0 Video Edit (SEDANG TIDAK TERSEDIA)

Tagihan: per video, harga PERKIRAAN (ditahan saat order, biaya akhir dari pemakaian nyata). resolution: 720p, 1080p (bawaan 720p). Batas waktu 45 menit.

| mode | images | video acuan | prompt |
|---|---|---|---|
| `default` Video yang Mau Diedit (MP4 / link TikTok / YouTube) | 0-1 | wajib maks 15 dtk | opsional |

| durasi | resolution | harga (Kredit) | tersedia |
|---|---|---|---|
| 5 dtk | 720p | - | tidak |
- Harga perkiraan: saldo ditahan saat order, biaya akhir dari pemakaian nyata; kelebihan kembali otomatis, kekurangan (jarang) dipotong.

### `upscale-gambar-v1` — Upscale Gambar V1 (SEDANG TIDAK TERSEDIA)
Perbesar & perjelas foto hingga 4x (maks. 4K). Detail wajah, rambut, dan tekstur dibangun ulang secara natural.
Tagihan: harga TETAP tampil saat tersedia per gambar. images: wajib 1 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: tidak.

### `upscale-gambar-v2` — Upscale Gambar V2 (SEDANG TIDAK TERSEDIA)
Versi paling jernih: rambut, alis, dan tekstur kulit paling detail, hingga 4K.
Tagihan: harga TETAP tampil saat tersedia per gambar. images: wajib 1 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: tidak.

### `upscale-gambar-v3` — Upscale Gambar V3 (SEDANG TIDAK TERSEDIA)
Detail dan warna lebih hidup dengan efek akhir kriuk, hingga 4K.
Tagihan: harga TETAP tampil saat tersedia per gambar. images: wajib 1 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: tidak.

### `upscale-muller-ai-v4` — Upscale Muller AI · V4 (SEDANG TIDAK TERSEDIA)
Tingkatkan resolusi dan ketajaman foto/gambar menjadi Ultra-HD super jernih.
Tagihan: harga TETAP tampil saat tersedia per gambar. images: wajib 1 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: tidak.

### `upscale-muller-ai-v2` — Upscale Muller AI V2 (SEDANG TIDAK TERSEDIA)
Engine upscale generasi terbaru berbasis ComfyUI V2 Ultra-HD. Mempertajam foto, tekstur, dan detail mikro secara maksimal.
Tagihan: harga TETAP tampil saat tersedia per gambar. images: wajib 1 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: tidak.

### `upscale-muller-ai-v3` — Upscale Muller AI V3 (SEDANG TIDAK TERSEDIA)
Engine upscale generasi terbaru dengan fitur AI Face & Portrait Remaster Ultra-HD.
Tagihan: harga TETAP tampil saat tersedia per gambar. images: wajib 1 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: tidak.

### `seedream-5-0-pro-v2` — Seedream 5.0 Pro · V2 (SEDANG TIDAK TERSEDIA)
Generator & modifikasi gambar AI Seedream 5.0 Pro kualitas ultra tajam.
Tagihan: harga TETAP tampil saat tersedia per gambar. images: wajib 5 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: tidak.

### `nano-banana-2-v10` — Nano Banana 2 · V10 (SEDANG TIDAK TERSEDIA)
Generator foto/gambar artistik ultra cepat dan ekonomis.
Tagihan: harga TETAP tampil saat tersedia per gambar. images: wajib 0 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: tidak.

### `nano-banana-2-1-v7` — Nano Banana 2.1 · V7 (SEDANG TIDAK TERSEDIA)
Generator & edit gambar Nano Banana 2.1 Google: teks atau hingga 3 gambar referensi.
Tagihan: harga TETAP tampil saat tersedia per gambar. images: wajib 3 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: tidak.

### `nano-banana-pro-v7` — Nano Banana Pro · V7 (SEDANG TIDAK TERSEDIA)
Generator gambar Nano Banana Pro Google kualitas tinggi: teks atau hingga 3 gambar referensi.
Tagihan: harga TETAP tampil saat tersedia per gambar. images: wajib 3 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: tidak.

### `nano-banana-2-lite-v7` — Nano Banana 2 Lite · V7 (SEDANG TIDAK TERSEDIA)
Generator gambar Nano Banana 2 Lite, tercepat: teks atau hingga 3 gambar referensi.
Tagihan: harga TETAP tampil saat tersedia per gambar. images: wajib 3 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: tidak.

### `kling-v3-image-r2` — Kling V3 Image · R2 (SEDANG TIDAK TERSEDIA)
Kling Image 3.0 resmi: teks ke gambar atau 1–3 gambar acuan, 1K/2K.
Tagihan: harga TETAP tampil saat tersedia per gambar. images: wajib 3 foto. prompt tidak dipakai. Batas waktu 10 menit. Tersedia: tidak.

### `grok-2-0-image-r4` — Grok 2.0 Image · R4 (SEDANG TIDAK TERSEDIA)
Model Flagship resmi xAI Grok 2.0 (Direct API) ultra realistis, render kilat 6s, 1K–2K Low & Medium.
Tagihan: per gambar, harga PERKIRAAN (lihat bagian Tagihan model gambar). aspect_ratio: auto, 1:1, 9:16, 16:9, 3:4, 4:3, 2:3, 3:2. resolution: 1k, 1.5k, 2k (bawaan 1k).

| resolution | ditahan saat order (Kredit) | tersedia | images | prompt | batas waktu |
|---|---|---|---|---|---|
| `1k` | - | tidak | opsional 0-5 | wajib | 10 menit |
| `1.5k` | - | tidak | opsional 0-5 | wajib | 10 menit |
| `2k` | - | tidak | opsional 0-5 | wajib | 10 menit |

## Tagihan model gambar (harga perkiraan)
Sama dengan Web Studio: (1) saat `POST /tasks`, saldo DITAHAN sebesar harga di `/models` untuk resolusi yang dipilih (field `cost` di jawaban order = jumlah yang ditahan). (2) Setelah gambar jadi, biaya akhir dihitung dari pemakaian nyata (resolusi, foto acuan, panjang prompt). (3) Kelebihan dikembalikan otomatis; bila biaya nyata lebih tinggi (jarang), kekurangannya dipotong dari saldo. `GET /tasks/{id}`: `cost` = biaya akhir, `billing{unit:per_image, price_type:estimate, held, extra_charged, settled}`, `refunded` = kelebihan yang dikembalikan (atau seluruhnya bila gagal). Semua tercatat di `GET /ledger`. Contoh: ditahan 542, biaya akhir 520 → `cost` 520, `refunded` 22. Hasil berupa gambar (`output.type` image/png atau image/jpeg, `width`/`height`); foto acuan masuk `images` (opsional, tanpa `mode`/`duration`).

Format media: foto JPG/PNG/WEBP maks 20 MB · video MP4/MOV/WEBM maks 100 MB · audio MP3/WAV/M4A/OGG maks 30 MB. Video acuan terbaik: satu adegan utuh tanpa potongan/transisi, satu orang dengan gerakan jelas. Foto wajah terang menghadap kamera.

Link sosial (17 Nov 2026): di `video`/`audio` (atau `POST /uploads` JSON `url`) boleh langsung link halaman TikTok (tiktok.com, vt.tiktok.com), Instagram Reels/post, atau Facebook video publik. Server mengambil videonya otomatis (biasanya ±5–30 detik, maks 50 detik); akun privat/video dihapus → 400 invalid_media, Kredit tidak dipotong. Durasi tetap mengikuti aturan mode (mis. Muller Motion 30s maks 30 detik).

Potong otomatis (17 Nov 2026): video/suara lebih panjang dari batas mode → 400 `media_too_long` (`duration_sec`, `max_seconds`, `trim_parameter`), Kredit tidak dipotong. Tawarkan ke pengguna, lalu kirim ulang dengan `video_start` / `audio_start` = detik mulai (mis. 0): server memotong salinan sepanjang batas mode [start, start+maks]. Biaya per detik dihitung dari potongan. `*_start` > 0 juga boleh untuk media yang tidak terlalu panjang.

## Endpoint
### GET /models (tanpa kunci)
Daftar model, mode, varian durasi, harga live, status, `images{min,max}`, `video{min_seconds,max_seconds}`, `audio{max_seconds}`, `max_processing_minutes`.
### GET /pricing (tanpa kunci)
Daftar harga ringkas, satu baris per model+mode+durasi/resolusi: `{model, model_name, mode, duration, resolution, price_type (fixed|estimate), unit (per_video|per_second|per_image), billed_by (video|detik_video_acuan|detik_suara|gambar), price_label (kalimat siap tampil), example, price (berlaku sekarang), normal_price, promo, min_billable_seconds, available, currency}`. SATUAN: per_video = harga tetap per video hasil; per_second = price × detik media acuan (video acuan untuk Muller Motion, suara untuk Lipsync HD), dibulatkan ke bawah, minimal min_billable_seconds (5). per_image = harga perkiraan per gambar (lihat Tagihan model gambar).
### POST /upload-links (link unggah untuk pengguna akhir)
Buat link sekali pakai `https://mullerai.id/unggah/<token>` (berlaku 30 menit, maks 5 berkas) agar pengguna Anda mengunggah foto/video/suara dari HP/komputernya sendiri. Jawaban `201`: `{token,url,expires_at,max_files}`. Cek hasil: `GET /upload-links/{token}` → `{status: waiting|uploaded|done|expired, files:[{id:"upl_...",kind,duration_sec}]}`; pakai `id` di `POST /tasks`.

### POST /uploads
Multipart field `file`, atau JSON `{"url": "https://..."}` (hanya https publik). Jawaban `201`: `{"id":"upl_...","kind":"image|video|audio","size_bytes":0,"duration_sec":5.0,"expires_in_hours":24}`.
```bash
curl https://mullerai.id/api/open/v1/uploads -H "Authorization: Bearer $MULLER_KEY" -F "file=@foto.jpg"
```
### POST /tasks
Header wajib `Idempotency-Key` (1-80 karakter `A-Za-z0-9._:-`, unik per order). Kirim ulang dengan kunci sama bila koneksi putus: jawaban sama, tidak dipotong dobel (header `Idempotent-Replayed: true`). Kunci sama dengan isi berbeda → `409 idempotency_key_reused`.
Body: `model`, `mode` (Omni Flash wajib; Muller Motion `30s` bawaan atau `23s`; model gambar tidak perlu), `duration` (Omni Flash 10/15; reference hanya 10), `prompt` (maks 5.000 karakter), `images` (daftar `upl_...` atau link https), `video`, `audio`, `aspect_ratio`, `resolution` (model gambar: mis. `1k`, `2k`, `4k`), `send_to_telegram` (opsional, bawaan `true`; `false` = hasil tidak dikirim ke Telegram, tetap ada di API & galeri Web Studio).
Contoh gambar: `{"model":"nano-banana-2-1","prompt":"botol parfum di atas batu, cahaya senja","resolution":"2k","aspect_ratio":"1:1"}`. Upscale: `{"model":"upscale-hd","images":["upl_FOTO"]}`. Face Swap: `{"model":"face-swap","images":["upl_FOTO_AWAL","upl_FOTO_WAJAH"]}`.
```bash
curl https://mullerai.id/api/open/v1/tasks -H "Authorization: Bearer $MULLER_KEY" -H "Idempotency-Key: order-0001" -H "Content-Type: application/json" -d '{"model":"muller-motion","mode":"30s","images":["upl_FOTO"],"video":"upl_VIDEO"}'
```
Jawaban `201`: `{"id":"MLR-XXXX-XXXX-XXXX","status":"processing","model":"muller-motion","mode":"30s","cost":1250,"balance_after":98750}`.
### GET /tasks/{id} · GET /tasks?limit=20 (maks 100)
`status`: `processing` → `succeeded` | `failed`. Field: `cost`, `refunded`, `billing{unit,total,billed_seconds,price_per_second}` (gambar: `price_type,held,extra_charged,settled`), `output{url,type,duration_sec,width,height}`, `deadline_at` (batas waktu; lewat = failed + refund otomatis paling lambat 15 menit kemudian), `output_expires_at` (hasil dihapus permanen 7 hari setelah order), `output_expired`, dan `error{code,message,refund}` bila gagal.
Selama `processing` ada `progress{stage,queue_ahead,note}`: `stage` = `waiting` (menunggu giliran; `queue_ahead` = jumlah order di depan), `rendering` (sedang dibuat; `percent` perkiraan kasar), atau `processing`. Order yang menunggu diproses otomatis, JANGAN kirim ulang. Penolakan `429 queue_full` memuat `queue_ahead` (jumlah order yang sedang antre) bila diketahui.
Saran polling: tiap 10-20 detik, atau pakai webhook.
### GET /balance · GET /ledger
`/ledger?source=api|all&from=YYYY-MM-DD&to=YYYY-MM-DD&limit=50&before_id=...` → mutasi `{id,direction,amount,balance_after,task_id,source(api|web|topup|other),description,created_at}`; halaman berikut pakai `next_before_id`.
### GET /changelog (tanpa kunci)
Catatan perubahan. Model dapat berubah, dinonaktifkan sementara, atau dihentikan sewaktu-waktu mengikuti ketersediaan penyedia. Bila memungkinkan, perubahan dikabarkan lebih dulu lewat Catatan Perubahan. Order ke model yang tidak tersedia ditolak tanpa memotong saldo, dan order yang gagal karena model dihentikan dikembalikan otomatis.

## Video Faceless & Motion Grafis (naskah dulu, bayar setelah setuju)
Dua layanan video dari TEMA, alur sama: tulis naskah (gratis, Kredit belum dipotong) → opsional ubah naskah → approve (Kredit dipotong) → pantau status sampai `completed` (`video_url`). Gagal = Kredit kembali otomatis. Naskah jenis berfakta didahului riset internet otomatis, jadi topik terbaru tetap akurat.
- **Video Faceless** `/faceless/...`: gambar & video stok yang nyambung tiap kalimat, suara narasi, teks per kata, musik.
- **Motion Grafis** `/motion/...`: animasi tulisan besar, kartu banding, grafik & angka, ikon 3D, logo aplikasi, jendela aplikasi + kursor.
  - Gaya tampilan **Papan Tulis Kapur** (`kapur`), **Spidol Papan Putih** (`spidol`), **Teks Berita** (`berita`), **Neon Malam** (`neon`), **Piksel Retro** (`piksel`): adegan sama dengan gaya biasa, tampilan khas (tulisan kapur/spidol muncul seperti ditulis, kata kunci diblok kuning, tulisan neon menyala, teks gim diketik per huruf). Harga sama; mendukung `media` & `news_context`.
  - Gaya **Kartun bertokoh** (`style`: `kartun` / `kartun_cewek` / `kartun_cowok` / `kartun_hijab`): satu tokoh kartun menjelaskan tema, mulut mengikuti suara, ikon 3D & kartu poin. Mendukung `news_context` (kartu sumber berita & foto asli berbingkai). Belum memakai `media`.
  - Gaya **Kartun Cerita** (`style`: `cerita`): dokumenter kartun bertutur (sejarah, kisah perusahaan & tokoh), tokoh kepala bulat, lampu sorot, kamera bergerak, label & stempel muncul saat kata diucapkan. Tambahan harga per video di `style_extra_price` (`GET /motion/options`). Suara hanya `budi` atau `ayu` (`voices_for_style`). Mendukung `news_context` (kartu sumber berita & foto asli di layar TV). Belum memakai `media`.
  - Gaya **Stickman** (`style`: `stickman`): orang lidi ala animasi papan tulis menjelaskan tema; banyak pose, benda, ikon, dan jenis kertas yang berganti tiap video; mulut mengikuti suara. Harga sama dengan gaya biasa. Belum memakai `media` dan belum mendukung `news_context` (ditolak di awal tanpa memotong Kredit).
  - Contoh hasil tiap gaya: `GET /motion/options` → `styles.<gaya>.sample_video` / `sample_poster` (alamat video & sampul, atau `null`).
  - Pilihan **Konteks Terbaru** (`news_context: true` di `POST /motion/scripts`, hanya bila `GET /motion/options` memuat blok `news_context`): untuk topik berita & peristiwa terbaru. Bahan hanya dari media tepercaya, foto asli berlisensi bebas bila ada, kartu sumber berita, dan tiap kalimat dicek faktanya (tidak lolos = `rejected`). Ada tambahan harga per video menurut `ai` (lihat `news_context.extra_price`; `gemini` tidak didukung di mode ini), sama untuk semua durasi; naskah mode ini yang tidak dibayar dibatasi per hari; menulis naskahnya ±1–3 menit.

| Metode | Alamat | Keterangan |
|---|---|---|
| GET | `/{layanan}/options` | Pilihan (jenis/gaya, AI, suara + contoh, harga per durasi & AI, batas media) |
| POST | `/{layanan}/scripts` | Tulis naskah. Body: `topic` (wajib), `duration` 30/60/120, `ai` gemini/haiku/sonnet/opus, `voice` arnold/hendra/dewi/ayu, `media` [`upl_...`] opsional. Faceless: `type`, `media_mode` mix/only_mine. Motion: `style` otomatis/flat/isometrik/grafik |
| POST | `/{layanan}/scripts/{id}/revise` | Ubah naskah: `{"instruction": "..."}` (gratis terbatas, `free_revisions_left`) |
| POST | `/{layanan}/scripts/{id}/approve` | Setujui → Kredit dipotong sebesar `price`, video mulai dibuat (±2–4 menit) |
| GET | `/{layanan}/{id}` | Status `draft` / `processing` / `completed` (`video_url`, `caption`, `hashtags`) / `failed` |

Media pengguna (opsional, video maks 10 detik): Faceless 30/60/120 dtk = maks 5/8/13 media; Motion Grafis = maks 3/5/8 (paling banyak 1/2/3 video). Motion Grafis memilah sendiri: logo tampil utuh di judul/penutup/kartu, tangkapan layar di bingkai HP/browser, foto di bingkai/latar. Video tanpa logo/tulisan Muller AI.
```bash
curl -X POST https://mullerai.id/api/open/v1/motion/scripts -H "Authorization: Bearer mlr_live_..." -H "Content-Type: application/json" \
  -d '{"topic":"Perbandingan Gemini 4 Argon, Carbon dan Hydrogen","duration":60,"style":"otomatis","ai":"haiku","voice":"arnold"}'
# → 201 {"id":"MLR-...","status":"draft","service":"motion","style":"grafik","script":[...],"price":1500,...}
```

## Riset TikTok Shop (`/research/...`)
Data penjualan TikTok Shop Indonesia: produk paling laku + foto produk, rincian lengkap, video jualan paling laku + link TikTok (video referensi), kreator, sesi live, dan peta pasar kategori. Biaya **300 Kredit per ambil data** (satu pencarian sampai 100 baris, satu rincian, atau satu halaman data terkait; pencarian video bisa >1 ambil data, lihat `calls_made`). GRATIS: permintaan yang sama di hari yang sama (WIB), hasil kosong/gangguan, kategori & peta pasar, sampul video, `resolve`, `prices`. Jawaban berbayar memuat `cost` dan `balance_after`. Maks 60 permintaan riset per menit per kunci.
- `POST|GET /research/products` · `/research/creators` · `/research/videos` · `/research/lives`: `keyword`, `category_id`, `date_range` (`yesterday`/`last7Day`/`last30Day`/`last60Day`/`last90Day`; video hanya 3 pertama), `sort` (`revenue`, `sales_volumn`, `revenue_growth_rate`, produk juga `commission_rate`/`unit_price_asc`), `page`; video: `production` (`all`/`ai`/`human`), `revenue_range`, `view_range`, `growth_range`, `duration_range`. Hasil di `data` (+ `has_more`). Produk memuat `image` (foto), harga, omset, terjual, growth, komisi, kategori, toko, `tiktok_url`; video memuat `tiktok_url`, views, omset, `is_ad`, `is_ai`, `roas`.
- `GET /research/detail?type=product|creator|video|live&id=...&date_range=last7Day|last30Day|last90Day`: rincian lengkap (produk: `gallery` foto, `description`, tren omset harian, persaingan, `reviews` = ulasan pembeli {avg, count, dist, items}; kreator: kontak bisnis bila ada; video: data iklan). `date_range` untuk produk & kreator (bawaan 7 hari).
- Saring tambahan (langsung di sumber data): produk `commission_range` ('10-20', '<5', '>20'), `is_affiliate` (1/0), `launch_days` ('<7', '<30', '>30'), `price_range`; kreator `creator_type` (INDEPENDENT / BELONGED_TO_SELLER), `followers_range`, `engagement_rate` (LOW/MEDIUM/HIGH); video `content_type` (video / multi_photo), `ads_roas` ('<1', '1-3', '>3'); live `followers_range` (pengikut host). `date_range` juga menerima tanggal bebas `yyyy-MM-dd~yyyy-MM-dd` (maks 30 hari).
- `POST /research/shops` (300 Kredit): peringkat toko/brand — `shop_type` (BRAND/RETAILER), `price_range`, `revenue_range`, `sort` (revenue, sales_volumn, revenue_growth_rate, affiliate_revenue, on_sell_product_count), periode maks 30 hari → `data[]` {shop_id, name, image, shop_type, revenue, sales, growth, unit_price, product_count_raw, affiliate_pct, self_pct, mall_pct, categories}. Detail: `/research/detail?type=shop&id=SHOP_ID`; terkait: `kind=shop_products|shop_creators|shop_videos|shop_lives`.
- `GET /research/product-analysis?id=PRODUCT_ID` (300 Kredit, gratis bila sudah dibuka dalam 7 hari): keunggulan produk `highlights[{title,text}]` + `attributes[{key,value}]`; belum tersedia → `404 not_found` tanpa potong Kredit, coba lagi beberapa menit.
- `POST /research/category-rank` (GRATIS): peringkat kategori `level` 1/2/3, `parent` opsional, `sort` (revenue, revenue_growth_rate, average_revenue, top3_shop_revenue_ratio[_asc]), `date_range` last7Day..last365Day → `data[]` {name, revenue, sales, growth, avg_per_shop, avg_price, top3_share}.
- `GET /research/related?kind=product_videos|product_creators|product_lives|creator_products|creator_videos|creator_lives&id=...&page=1`.
- `GET /research/categories` (kategori utama) · `?parent=ID&level=2|3` (sub-kategori + `market`: omset 30 hari, `sales`, `avg_price`, `growth`, `top3_share`; tanggal di `market_as_of`). Gratis.
- `GET /research/videos/{video_id}/cover?handle=akun` (sampul) · `GET /research/resolve?url=link_produk` → `product_id` · `GET /research/prices`. Gratis.
Error: `402 insufficient_balance`, `404 not_found`, `400 invalid_parameter`, `429 rate_limited`, `503 research_unavailable`/`feature_disabled` (semua tanpa potong Kredit). MCP: `riset_produk`, `riset_video`, `riset_kreator`, `riset_live`, `riset_detail`, `riset_terkait`, `riset_kategori`, `riset_sampul_video`, `riset_dari_link`, `riset_tarif`.

## Kode error HTTP
Bentuk: `{"error":{"code":"...","message":"..."}}`.
| HTTP | code | arti |
|---|---|---|
| 400 | `invalid_parameter, invalid_media, unknown_model, invalid_json` | isian salah, Kredit tidak dipotong |
| 400 | `media_too_long` | video/suara melebihi batas mode: tawarkan potong ke pengguna, kirim ulang dengan video_start/audio_start; Kredit tidak dipotong |
| 400 | `idempotency_key_required` | header Idempotency-Key belum dikirim |
| 400/503 | `model_unavailable` | model sedang tidak tersedia/server render tak terhubung; Kredit tidak dipotong, coba lagi (retry_after_seconds) atau model lain |
| 429 | `queue_full` | antrean model penuh (mis. Muller Motion GPU); Kredit tidak dipotong, kirim ulang setelah retry_after_seconds dengan Idempotency-Key yang sama |
| 401 | `invalid_api_key` | kunci salah/dicabut |
| 402 | `insufficient_balance` | Kredit kurang, top up dulu |
| 403 | `ip_not_allowed, account_not_active, account_disabled` | IP tidak terdaftar / akses ditangguhkan |
| 404 | `task_not_found` | task bukan milik akun ini |
| 409 | `idempotency_key_reused, request_in_progress, duplicate_request` | konflik kunci order |
| 413 | `file_too_large` | berkas terlalu besar |
| 429 | `too_many_failed_auth` | terlalu banyak kunci salah |

## Kode error task gagal (`error.code`)
- `content_rejected`: Foto, video, atau prompt ditolak filter keamanan konten (misalnya unsur 18+, kekerasan, tokoh publik, atau merek). Ganti media/prompt lalu kirim ulang.
- `minor_detected`: Wajah di media terdeteksi seperti anak di bawah umur. Gunakan media orang dewasa.
- `invalid_media`: Media tidak bisa diproses (format rusak/tidak didukung atau wajah tidak terdeteksi). Unggah media lain yang jelas.
- `provider_busy`: Layanan sedang sibuk atau mengalami gangguan sementara. Silakan coba lagi beberapa menit lagi.
- `timeout`: Render melewati batas waktu. Coba kirim ulang beberapa saat lagi.
- `generation_failed`: Proses pembuatan gagal. Silakan coba lagi; bila berulang, hubungi dukungan dengan menyertakan ID task.

## Webhook
Atur URL https di Dasbor (dapat rahasia `whsec_...`). Event `task.succeeded` / `task.failed`, body `{id,type,created_at,data:<sama dengan GET /tasks/{id}>}`. Header `Muller-Signature: t=<unix>,v1=<hex>` dan `Muller-Event-Id`. Verifikasi: HMAC-SHA256(rahasia, `<t>.` + body mentah) == v1, tolak bila t > 5 menit. Jawab 2xx dalam 10 detik; bila tidak, dikirim ulang 8 kali selama ±24 jam (jeda 30 dtk, 2 mnt, 10 mnt, 30 mnt, 60 mnt, 180 mnt, 360 mnt, 720 mnt). Event bisa terkirim lebih dari sekali: deduplikasi pakai `id` event. Riwayat & kirim ulang manual ada di Dasbor.
```python
import hmac, hashlib, time
def verify(raw_body: bytes, header: str, secret: str) -> bool:
    p = dict(x.split('=', 1) for x in header.split(','))
    if abs(time.time() - int(p['t'])) > 300:
        return False
    mac = hmac.new(secret.encode(), p['t'].encode() + b'.' + raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(mac, p['v1'])
```

## Ketentuan singkat
Dilarang memakai layanan untuk kegiatan yang melanggar hukum (judi, penipuan, pornografi, eksploitasi anak, ujaran kebencian, meniru wajah/suara orang tanpa izin, dll.). Developer bertanggung jawab atas media, prompt, dan hasil lewat kuncinya. Akses bisa ditangguhkan bila ada dugaan pelanggaran. Ketentuan lengkap: https://mullerai.id/developer#ketentuan

## Catatan perubahan
- 2026-12-13 [added] Motion Grafis: gaya baru Stickman (`style: stickman`): Orang lidi ala animasi papan tulis menjelaskan tema: banyak pose, benda, ikon, dan 7 jenis kertas yang berganti tiap video, mulut mengikuti suara. Harga sama dengan gaya lain. Belum memakai `media` dan belum mendukung `news_context` (lihat `styles_without_media` dan `news_context.styles_not_supported` di `GET /motion/options`).
- 2026-12-13 [added] Motion Grafis: contoh video tiap gaya di `GET /motion/options`: Tiap gaya di `styles` kini memuat `sample_video` dan `sample_poster` (alamat video & gambar sampul contoh hasil gaya itu, atau `null` bila belum ada), supaya bisa ditunjukkan ke pengguna sebelum memilih. Baru juga: `media.styles_without_media` (gaya yang mengabaikan `media`) dan `news_context.styles_not_supported` (gaya yang belum bisa memakai `news_context`; order dengan kombinasi itu ditolak di awal tanpa memotong Kredit).
- 2026-12-13 [added] Parameter `send_to_telegram` di POST /tasks: Opsional, bawaan `true` (seperti sebelumnya: hasil dikirim ke Telegram bila akun tertaut). Kirim `"send_to_telegram": false` agar hasil order itu tidak dikirim ke Telegram; hasil tetap ada di `GET /tasks/{id}`, webhook, dan galeri Web Studio. Tidak memengaruhi harga.
- 2026-12-12 [changed] Harga naik: Wan 3.0 (30s) · V8: `wan-3-0-30s-v8`: 5 detik, 480P: 7.300 → 9.000 Kredit; 10 detik, 480P: 7.300 → 9.000 Kredit; 15 detik, 480P: 7.300 → 9.000 Kredit; 20 detik, 480P: 7.300 → 9.000 Kredit; 25 detik, 480P: 7.300 → 9.000 Kredit; 30 detik, 480P: 7.300 → 9.000 Kredit; 5 detik, 720P: 9.750 → 12.000 Kredit; 10 detik, 720P: 9.750 → 12.000 Kredit; 15 detik, 720P: 9.750 → 12.000 Kredit; 20 detik, 720P: 9.750 → 12.000 Kredit; 25 detik, 720P: 9.750 → 12.000 Kredit; 30 detik, 720P: 9.750 → 12.000 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-12-12 [changed] Harga naik: Wan 3.0 Prime (30s) · V8: `wan-3-0-prime-30s-v8`: 30 detik, 480P: 6.750 → 9.000 Kredit; 30 detik, 720P: 9.800 → 13.000 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-12-12 [added] Model video baru: Omni Flash · V7 (`omni-flash-v7`): Video Google Omni Flash dengan suara, `duration` 10 atau 15 detik, `resolution` 720p atau 1080p, rasio `9:16` / `16:9`. Dari teks saja, atau 1 foto di `images` (opsional). Harga 10 dtk 400 / 15 dtk 500 Kredit. Kapasitas harian terbatas: bila sedang penuh, model tampil `unavailable` dan order ditolak tanpa memotong saldo.
- 2026-12-11 [changed] Seedance 2.5 Flash 30s · V8: video acuan dibuka: `seedance-2-5-flash-30s-v8` mode `r2v` kini menerima 1 `video` acuan opsional (minimal 2 detik, tidak lebih panjang dari `duration`) selain foto. Dengan video acuan, Kredit memakai tarif pakai video (lebih tinggi, tetap satu harga per pita 5-15 / 20-30 detik). Tanpa video acuan harga tidak berubah. Biaya final tercantum di jawaban POST /tasks.
- 2026-12-11 [changed] HappyWan · V8: video acuan dibuka: `happywan-standard-45s-v8` dan `happywan-prime-45s-v8` mode `r2v` kini menerima 1 `video` acuan opsional (2-45 detik) selain foto. Dengan video acuan, Kredit = tarif per detik resolusi terpilih x (detik hasil + detik video acuan, dibulatkan ke atas). Tanpa video acuan harga tidak berubah. Biaya final tercantum di jawaban POST /tasks.
- 2026-12-10 [changed] Harga naik: Omni Flash: `omni-flash`: text, 10 detik: 300 → 400 Kredit; start_frame, 10 detik: 300 → 400 Kredit; ingredients, 10 detik: 300 → 400 Kredit; reference, 10 detik: 300 → 400 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-12-10 [changed] Harga naik: Muse: `muse`: default, 10 detik: 200 → 300 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-12-10 [changed] Harga naik: HappyWan Standard (45s) · V8: `happywan-standard-45s-v8`: 15 detik, 480P: 6.500 → 6.600 Kredit; 30 detik, 480P: 13.000 → 13.100 Kredit; 35 detik, 480P: 15.200 → 15.300 Kredit; 10 detik, 720P: 9.000 → 9.100 Kredit; 15 detik, 720P: 13.600 → 13.700 Kredit; 25 detik, 720P: 22.600 → 22.700 Kredit; 30 detik, 720P: 27.100 → 27.200 Kredit; 35 detik, 720P: 31.600 → 31.700 Kredit; 40 detik, 720P: 36.100 → 36.300 Kredit; 45 detik, 720P: 40.600 → 40.800 Kredit; 5 detik, 1080P: 8.900 → 9.000 Kredit; 15 detik, 1080P: 26.600 → 26.700 Kredit; 20 detik, 1080P: 35.400 → 35.600 Kredit; 25 detik, 1080P: 44.300 → 44.500 Kredit; 30 detik, 1080P: 53.100 → 53.300 Kredit; 35 detik, 1080P: 62.000 → 62.200 Kredit; 40 detik, 1080P: 70.800 → 71.200 Kredit; 45 detik, 1080P: 79.700 → 80.000 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-12-10 [added] Model video baru: Veo 3.1 Lite · V7 (`veo-3-1-lite-v7`): Video Google Veo 3.1 Lite 8 detik Full HD 1080p, rasio `9:16` / `16:9`. Dari teks saja, atau 1 foto di `images` sebagai adegan awal (opsional). Harga 1.150 Kredit per video. Saat ramai, order antre sebentar.
- 2026-12-10 [added] Riset TikTok Shop: filter lengkap, peringkat kategori, ulasan pembeli: Saring baru langsung di sumber data: produk `commission_range`, `is_affiliate`, `launch_days`; kreator `creator_type`, `followers_range`, `engagement_rate`; video `content_type`, `ads_roas`; live `followers_range`; `date_range` tanggal bebas `yyyy-MM-dd~yyyy-MM-dd` (maks 30 hari). Baru: `POST /research/category-rank` (gratis). Detail produk kini memuat `reviews` (ulasan pembeli) dan menerima `date_range` 7/30/90 hari. MCP: parameter saring baru di `riset_produk`, `riset_kreator`, `riset_video`, `riset_live`, `periode` di `riset_detail`, dan alat baru `riset_peringkat_kategori`. Juga `GET /research/product-analysis` (keunggulan & atribut produk, 300 Kredit) / MCP `riset_keunggulan_produk`, dan riset TOKO: `POST /research/shops`, detail `type=shop`, terkait `shop_*` / MCP `riset_toko`.
- 2026-12-10 [changed] Batas `prompt` naik jadi 20.000 karakter: `prompt` di API & MCP kini boleh sampai 20.000 karakter (sebelumnya 5.000). Beberapa model punya batas lebih kecil dari mesinnya: `grok-1-5-video`, `agnes-video-2-5` & `seedance-2-5-max-30s-v8` 5.000, `minimax-h3-video` 7.000, `wan-3-0-hindia-15s-v8` 19.500; lebih dari itu ditolak di awal tanpa potong Kredit. Tips video berdialog: taruh kalimat dialog di bagian AWAL `prompt` (mis. `She says in Indonesian: "..."`), karena pada prompt yang panjang bagian akhirnya bisa terabaikan dan ucapan dikarang sendiri oleh mesin video.
- 2026-12-10 [added] Riset TikTok Shop di API & MCP: Endpoint baru `/research/...`: produk TikTok Shop Indonesia paling laku beserta foto produk & rincian lengkap, video jualan paling laku + link TikTok (video referensi), kreator, sesi live, dan peta pasar kategori (gratis). 300 Kredit per ambil data; permintaan yang sama di hari yang sama, hasil kosong, dan gangguan tidak dipotong. MCP: `riset_produk`, `riset_video`, `riset_kreator`, `riset_live`, `riset_detail`, `riset_terkait`, `riset_kategori`, `riset_sampul_video`, `riset_dari_link`, `riset_tarif`. Rincian di bagian Riset TikTok Shop dokumentasi.
- 2026-12-10 [added] Model gambar baru · V7: Nano Banana 3 (hemat): `nano-banana-3-v7`: Nano Banana 3 versi hemat, dari `prompt` saja atau dengan 1-3 `images` acuan (edit/gabung foto). `resolution` `1K` atau `2K` (bawaan 2K), rasio 1:1 / 9:16 / 16:9 / 3:4 / 4:3. Harga tetap per gambar mengikuti resolusi (lebih murah dari `nano-banana-3`); saat ramai order antre sebentar. Butuh 4K/8K atau rasio lain → pakai `nano-banana-3`. Tarif terkini di `GET /models` dan `GET /pricing`.
- 2026-12-09 [changed] Harga naik: HappyWan Standard (45s) · V8: `happywan-standard-45s-v8`: 5 detik, 480P: 2.100 → 2.200 Kredit; 10 detik, 480P: 4.200 → 4.400 Kredit; 15 detik, 480P: 6.200 → 6.500 Kredit; 20 detik, 480P: 8.300 → 8.700 Kredit; 25 detik, 480P: 10.400 → 10.900 Kredit; 30 detik, 480P: 12.500 → 13.000 Kredit; 35 detik, 480P: 14.600 → 15.200 Kredit; 40 detik, 480P: 16.600 → 17.400 Kredit; 45 detik, 480P: 18.700 → 19.600 Kredit; 5 detik, 720P: 4.400 → 4.600 Kredit; 10 detik, 720P: 8.600 → 9.000 Kredit; 15 detik, 720P: 13.000 → 13.600 Kredit; 20 detik, 720P: 17.300 → 18.100 Kredit; 25 detik, 720P: 21.500 → 22.600 Kredit; 30 detik, 720P: 25.900 → 27.100 Kredit; 35 detik, 720P: 30.200 → 31.600 Kredit; 40 detik, 720P: 34.400 → 36.100 Kredit; 45 detik, 720P: 38.800 → 40.600 Kredit; 5 detik, 1080P: 8.500 → 8.900 Kredit; 10 detik, 1080P: 17.000 → 17.800 Kredit; 15 detik, 1080P: 25.400 → 26.600 Kredit; 20 detik, 1080P: 33.800 → 35.400 Kredit; 25 detik, 1080P: 42.300 → 44.300 Kredit; 30 detik, 1080P: 50.700 → 53.100 Kredit; 35 detik, 1080P: 59.200 → 62.000 Kredit; 40 detik, 1080P: 67.600 → 70.800 Kredit; 45 detik, 1080P: 76.000 → 79.700 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-12-09 [changed] Harga naik: HappyWan Prime (45s) · V8: `happywan-prime-45s-v8`: 5 detik, 480P: 2.550 → 2.800 Kredit; 10 detik, 480P: 5.100 → 5.600 Kredit; 15 detik, 480P: 7.600 → 8.400 Kredit; 20 detik, 480P: 10.200 → 11.200 Kredit; 25 detik, 480P: 12.800 → 14.000 Kredit; 30 detik, 480P: 15.300 → 16.800 Kredit; 35 detik, 480P: 17.800 → 19.600 Kredit; 40 detik, 480P: 20.400 → 22.400 Kredit; 45 detik, 480P: 23.000 → 25.200 Kredit; 5 detik, 720P: 5.800 → 6.300 Kredit; 10 detik, 720P: 11.500 → 12.600 Kredit; 15 detik, 720P: 17.200 → 18.900 Kredit; 20 detik, 720P: 23.000 → 25.200 Kredit; 25 detik, 720P: 28.700 → 31.500 Kredit; 30 detik, 720P: 34.400 → 37.800 Kredit; 35 detik, 720P: 40.200 → 44.100 Kredit; 40 detik, 720P: 45.900 → 50.400 Kredit; 45 detik, 720P: 51.700 → 56.700 Kredit; 5 detik, 1080P: 11.700 → 12.800 Kredit; 10 detik, 1080P: 23.300 → 25.600 Kredit; 15 detik, 1080P: 35.000 → 38.400 Kredit; 20 detik, 1080P: 46.600 → 51.100 Kredit; 25 detik, 1080P: 58.200 → 63.900 Kredit; 30 detik, 1080P: 69.800 → 76.700 Kredit; 35 detik, 1080P: 81.400 → 89.400 Kredit; 40 detik, 1080P: 93.100 → 102.200 Kredit; 45 detik, 1080P: 104.800 → 115.000 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-12-09 [added] Model gambar baru · V13: Nano Banana 3: `nano-banana-3`: model gambar terbaru Google, dari `prompt` saja atau dengan 1-3 `images` acuan (edit/gabung foto), tulisan di gambar rapi. `resolution` `1K` / `2K` / `4K` / `8K`, rasio auto / 1:1 / 9:16 / 16:9 / 3:4 / 4:3 / 2:3 / 3:2 / 4:5 / 5:4 / 21:9. Harga tetap per gambar mengikuti resolusi; tarif terkini di `GET /models` dan `GET /pricing`.
- 2026-12-09 [added] Model baru · V8: HappyWan Standard & HappyWan Prime: `happywan-standard-45s-v8` dan `happywan-prime-45s-v8` (Prime = kualitas lebih tinggi): video bersuara 5-45 detik (kelipatan 5), resolusi `480p` / `720p` / `1080p`, rasio 9:16 / 16:9 / 1:1 / 4:3 / 3:4 / 21:9. Mode `t2v` (teks), `i2v` (1 foto), `f2f` (2 foto: awal & akhir), `r2v` (1-50 foto referensi, sebut @image1, @image2 di `prompt`). `prompt` wajib (maks 20.000 karakter). Video & audio acuan belum diterima. Harga mengikuti durasi & resolusi; tarif terkini di `GET /models` dan `GET /pricing`.
- 2026-12-08 [changed] Harga naik: MC HD+ 1080p · V2: `mc-hd-1080p-v2`: 5 detik: 3.750 → 6.000 Kredit; 10 detik: 3.750 → 6.000 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-12-08 [changed] Harga naik: Muller Motion: `muller-motion`: 23s: 260 → 295 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-12-08 [changed] Harga naik: Grok 1.5 Video: `grok-1-5-video`: 10 detik, 480P: 1.000 → 2.590 Kredit; 15 detik, 480P: 1.000 → 3.885 Kredit; 10 detik, 720P: 1.000 → 4.856 Kredit; 15 detik, 720P: 1.000 → 7.285 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-12-07 [changed] Harga naik: MC HD+ 1080p (30s) · V8: `mc-hd-1080p-30s-v8`: 30 detik: 3.750 → 7.500 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-12-07 [changed] Harga naik: BetaMotion 1080p Pro (30s) · V5: `betamotion-1080p-pro`: 30 detik: 3.750 → 6.750 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-12-07 [changed] Harga naik: BetaMotion 1080p Plus (30s) · V5: `betamotion-1080p-plus`: 30 detik: 4.500 → 6.000 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-12-07 [added] Model baru · V14: Wan 3.0: `wan-3-0-v14`: video bersuara 5-30 detik, resolusi `480p` / `720p` / `1080p`, rasio auto / 16:9 / 9:16 / 1:1 / 4:3 / 3:4. Mode `t2v` (teks), `i2v` (1 foto), `f2f` (2 foto: awal & akhir), `r2v` (1-9 foto referensi) dan `v2v` (ganti karakter: 1 `video` acuan maks 15 detik + foto opsional; tanpa foto wajib `prompt`). Tagihan PER DETIK video (720p 2x, 1080p 4x); mode `v2v` durasi hasil = durasi video acuan dan ditagih 2x detik acuan. Tarif terkini di `GET /models` dan `GET /pricing`.
- 2026-12-05 [changed] Harga naik: Kling MC 2.6 Std · V8: `kling-mc-2-6-std-v8`: 30 detik: 3.750 → 6.000 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-12-05 [added] Model baru · V13: Video Upscaler: `video-upscaler-v13`: jernihkan video buram / resolusi rendah jadi HD (detail wajah, kulit & tekstur kembali, isi & gerakan tetap sama). Kirim 1 `video` (maksimal 60 detik, 50 MB), tanpa `prompt` dan tanpa `images`; pilih `resolution` `1080p` / `2k` / `4k`. Rasio, suara & durasi mengikuti video Anda. Tagihan PER DETIK video yang dikirim (dibulatkan ke bawah, minimal 1 detik) x tarif resolusi; tarif terkini di `GET /models` dan `GET /pricing`.
- 2026-12-04 [changed] Omni Flash Extend · V3: video masukan sampai 3 menit: `omni-flash-extend-v3` (+10 detik) kini menerima `video` 3 detik sampai 3 menit (sebelumnya maks 10 detik). Lanjutan dimulai persis dari akhir video lalu digabung jadi satu video utuh; rasio & resolusi mengikuti video Anda (sebelumnya selalu 1080p). Harga tidak berubah.
- 2026-12-03 [added] 2 model video baru · V2: Kling 4.0 Flash & Kling 4.0 Standar: `kling-4-0-flash-v2` (video 15 detik) dan `kling-4-0-standar-v2` (video 10 detik): 1 foto + `prompt` jadi video 720p bersuara. `kling-4-0-standar-v2` menerima `images` ke-2 opsional sebagai foto akhir (video berakhir di foto itu). Rasio mengikuti bentuk foto (foto tegak → video tegak), jadi tidak ada pilihan `aspect_ratio`. Harga datar per video; harga & status terkini di `GET /models` dan `GET /pricing`.
- 2026-11-30 [changed] Harga naik: Kling 2.5 Turbo (10s) · V5: `kling-2-5-turbo-10s-v5`: 10 detik, 720P: 4.150 → 4.950 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-11-30 [changed] Omni Flash Extend 15 Detik · V3: asisten lanjutan otomatis: Bila `prompt` kosong atau hanya meminta melanjutkan (mis. "lanjutkan narasi dari video ini"), ucapan & gambar video Anda dibaca otomatis lalu ditulis lanjutan yang menyambung (tokoh, suara, dan kalimat terakhir narasi). Prompt yang sudah berisi dialog dalam tanda kutip dipakai apa adanya. Menambah ±20–40 detik waktu proses; harga tetap.
- 2026-11-30 [changed] Omni Flash Extend 15 Detik · V3: foto acuan opsional: `omni-flash-extend-15-detik-v3` kini menerima 1 `images` opsional: foto tokoh di video (mis. foto awal yang dipakai) supaya baju & wajah tetap sama di lanjutan. Tanpa foto, lanjutan tetap menyambung paling mulus dari akhir video; dengan foto, baju & wajah lebih terjaga tapi posisi kamera di titik sambung bisa sedikit bergeser. Harga tetap.
- 2026-11-30 [added] Model baru · V3: Omni Flash Extend 15 Detik: `omni-flash-extend-15-detik-v3`: perpanjang video Anda 15 detik. Kirim 1 `video` (3 detik sampai 3 menit) + `prompt` arahan lanjutan; lanjutan dimulai persis dari akhir video lalu digabung jadi satu video utuh (video 15 detik menjadi ±30 detik). Video panjang pun bisa diperpanjang; untuk hasil lebih panjang lagi, kirim hasilnya sebagai `video` order berikutnya. Rasio & resolusi mengikuti video (paling pas 9:16 / 16:9). Tidak menerima `images`. Harga datar per video; harga & status terkini di `GET /models` dan `GET /pricing`. `omni-flash-extend-v3` (+10 detik) tetap tersedia.
- 2026-11-29 [added] Model motion baru · V5: BetaMotion 1080p Plus (30s): 1 foto karakter + 1 video gerakan (maksimal 30 detik) jadi video 1080p yang meniru gerakan video acuan. `prompt` opsional. Harga datar per video; harga & status terkini di `GET /models` dan `GET /pricing`.
- 2026-11-28 [added] Model lipsync baru · V5: Minimax LipSync Pro (30s): `minimax-lipsync-pro-30s-v5`: 1 foto wajah + 1 `audio` (1–30 detik) jadi video bicara/bernyanyi 720p, rasio mengikuti foto. `prompt` opsional untuk mengarahkan ekspresi & gerakan. Harga datar per video berapa pun panjang suaranya; harga & status terkini di `GET /models` dan `GET /pricing`.
- 2026-11-28 [added] 13 model video baru · V5 (foto ke video): Semua butuh 1 foto + prompt, harga datar per video: `seedance-2-5-15s-v5` (15 detik ±1080p, foto jangan berwajah orang), `seedance-2-15s-v5` (15 detik 720p), `kling-4-0-15s-v5` (15 detik 720p), `kling-2-1-pro-10s-v5` (10 detik, tanpa audio), `kling-2-5-turbo-10s-v5` (10 detik, tanpa audio), `grok-imagine-1-5-15s-v5` (15 detik), `kling-3-0-10s-v5` / `kling-3-0-15s-v5`, `hailuo-2-3-std-10s-v5` / `hailuo-2-3-pro-10s-v5` (768p), `ltx-2-3-10s-v5`, `ltx-2-5-pro-10s-v5`, `ltx-2-5-fast-10s-v5` (1080p). Seedance 2.5/2, Kling 4.0 & Kling 2.1 Pro menerima `aspect_ratio`; model lain rasionya mengikuti foto. Harga & status terkini di `GET /models` dan `GET /pricing`.
- 2026-11-27 [changed] Harga naik: Kling MC 2.6 Std · V8: `kling-mc-2-6-std-v8`: 30 detik: 3.750 → 4.500 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-11-27 [changed] Harga naik: Seedance 2.5 KW 15s · V9: `seedance-2-5-kw-15s-v9`: 15 detik, 1080P: 1.950 → 2.250 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-11-27 [changed] Harga naik: Muller Motion: `muller-motion`: 23s: 250 → 260 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-11-27 [changed] Harga naik: Lipsync HD: `lipsync-hd`: default: 150 → 260 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-11-27 [changed] Harga naik: Wan 3.0 Prime (30s) · V8: `wan-3-0-prime-30s-v8`: 30 detik, 720P: 9.000 → 9.800 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-11-27 [added] Motion Grafis: 5 gaya baru: `style` di `POST /motion/scripts` (MCP `motion_grafis_naskah(gaya=...)`) kini juga menerima `kapur` (Papan Tulis Kapur: tulisan kapur muncul seperti ditulis di papan hijau), `spidol` (Spidol Papan Putih), `berita` (Teks Berita: huruf tebal, kata kunci diblok kuning), `neon` (Neon Malam: tulisan & garis menyala) dan `piksel` (Piksel Retro: gaya gim 16-bit, teks diketik per huruf). Harga sama dengan gaya biasa; mendukung `media` dan `news_context`. Daftar lengkap di `GET /motion/options` → `styles`.
- 2026-11-27 [changed] Lipsync HD: suara kembali maks 30 detik: `lipsync-hd`: batas `audio` turun lagi dari 60 ke 30 detik karena suara yang lebih panjang masih sering gagal di mesin render. Suara lebih dari 30 detik: pakai `audio_start` untuk memilih potongan 30 detik.
- 2026-11-26 [changed] Harga naik: Wan 3.0 Video · V1: `wan-3-0-video-v1`: 10 detik, 720P: 3.000 → 6.000 Kredit; 10 detik, 480P: 3.000 → 4.000 Kredit; 10 detik, 720P: 1.500 → 3.000 Kredit; 10 detik, 480P: 1.500 → 3.000 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-11-26 [added] 3 model video baru · V8: Wan 3.0 (30s), Wan 3.0 Prime (30s), Kling MC 2.6 Std: `wan-3-0-30s-v8`: 480p / 720p, rasio 9:16 / 16:9, tanpa audio; `mode` = `t2v` / `i2v` (1 foto) / `f2f` (2 foto) = hasil 30 detik, atau `r2v` (hingga 9 foto + hingga 5 video acuan 3–15 detik, total video maks 15 detik) = 5–30 detik (pakai video maks 15). `wan-3-0-prime-30s-v8`: 30 detik 480p / 720p, prompt saja, 1 foto (frame awal) atau 2 foto (awal + akhir). Motion control `kling-mc-2-6-std-v8`: 1 foto + 1 video gerakan (2–30 detik), 720p. Prompt wajib (kecuali motion control). Harga datar per video (Wan mengikuti resolusi), harga & status terkini di `GET /models` dan `GET /pricing`.
- 2026-11-26 [changed] Muller Motion 23s aktif lagi: `muller-motion` varian `23s` bisa dipesan lagi (sempat dihentikan 22-26 Nov karena mesin render lambat). Harga tetap per detik video acuan, minimal 5 detik; harga terkini di `GET /pricing`.
- 2026-11-26 [changed] Lipsync HD: suara kembali maks 60 detik: `lipsync-hd`: batas `audio` kembali ke 60 detik (sejak 25 Nov sempat 30 detik).
- 2026-11-25 [changed] Lipsync HD: suara maks 30 detik (sementara): `lipsync-hd`: batas `audio` turun dari 60 ke 30 detik karena suara yang lebih panjang sedang sering gagal di mesin render. Suara lebih dari 30 detik: pakai `audio_start` untuk memilih potongan 30 detik. Kami kabari di sini bila batas 60 detik kembali.
- 2026-11-25 [added] Model video baru · V5: Wan 3 720p (30s): `wan-3-720p-30s-v5`: video 30 detik 720p dengan audio, dari prompt saja atau + 1 foto sebagai frame awal (`images` 0–1), rasio 9:16 / 16:9 / 1:1, prompt wajib. Harga datar per video, harga & status terkini di `GET /models` dan `GET /pricing`.
- 2026-11-24 [added] 2 model video baru · V5: Kling 4 (20s) dan Kling 4 R2V (15s): `kling-4-20s-v5`: video 20 detik 720p dengan audio, dari prompt saja atau + 1 foto sebagai frame awal (`images` 0–1), rasio 9:16 / 16:9 / 1:1. `kling-4-r2v-15s-v5` (`mode` = `r2v`): referensi ke video 15 detik 720p dengan audio, 1–10 foto (sebut di prompt sebagai @Image1, @Image2) + 1 video acuan opsional, prompt wajib. Harga datar per video, harga & status terkini di `GET /models` dan `GET /pricing`.
- 2026-11-24 [changed] Grok 1.5 Lite · V6 kini bisa resolusi 480p: `grok-1-5-lite-v6`: `resolution` sekarang `480p` / `720p` / `1080p` (sebelumnya 720p & 1080p saja). 480p paling hemat, durasi tetap 6 / 10 / 15 detik. Default tetap 720p. Harga terkini di `GET /pricing`.
- 2026-11-24 [added] 3 model video baru · V8: MiniMax H3 V2, Motion Control 30s, MC HD+ 1080p: `minimax-h3-v2-20s-v8`: durasi 5 / 10 / 15 / 20 detik, 480p / 768p / 1080p, rasio 9:16 / 16:9; `mode` = `t2v` (teks), `i2v` (1 foto), `f2f` (2 foto: awal & akhir), `r2v` (hingga 9 foto + hingga 3 video acuan, total video maks 20 detik) atau `v2v` (1 video acuan + maks 1 foto); video acuan di atas 720p dikecilkan otomatis; tanpa audio; harga mengikuti resolusi (semua durasi sama). Motion control `motion-control-30s-v8` (480p / 720p) dan `mc-hd-1080p-30s-v8` (1080p): wajib 1 foto karakter + 1 video gerakan 2–30 detik, durasi hasil mengikuti video, prompt opsional. Harga & status terkini di `GET /models` dan `GET /pricing`.
- 2026-11-22 [changed] Harga naik: Muller Motion: `muller-motion`: 30s: 188 → 250 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-11-22 [changed] Harga naik: Wan 3.0 Max · R5: `wan-3-0-max-r5`: 5 detik, 480P: 1.825 → 2.010 Kredit; 10 detik, 480P: 3.650 → 4.020 Kredit; 15 detik, 480P: 5.475 → 6.030 Kredit; 20 detik, 480P: 7.300 → 8.040 Kredit; 25 detik, 480P: 9.125 → 10.050 Kredit; 30 detik, 480P: 10.950 → 12.060 Kredit; 5 detik, 720P: 3.750 → 4.125 Kredit; 10 detik, 720P: 7.500 → 8.250 Kredit; 15 detik, 720P: 11.250 → 12.375 Kredit; 20 detik, 720P: 15.000 → 16.500 Kredit; 25 detik, 720P: 18.750 → 20.625 Kredit; 30 detik, 720P: 22.500 → 24.750 Kredit; 5 detik, 1080P: 7.375 → 8.125 Kredit; 10 detik, 1080P: 14.750 → 16.250 Kredit; 15 detik, 1080P: 22.125 → 24.375 Kredit; 20 detik, 1080P: 29.500 → 32.500 Kredit; 25 detik, 1080P: 36.875 → 40.625 Kredit; 30 detik, 1080P: 44.250 → 48.750 Kredit; v2v, 5 detik, 480P: 3.650 → 4.020 Kredit; v2v, 10 detik, 480P: 7.300 → 8.040 Kredit; v2v, 15 detik, 480P: 10.950 → 12.060 Kredit; v2v, 5 detik, 720P: 7.500 → 8.250 Kredit; v2v, 10 detik, 720P: 15.000 → 16.500 Kredit; v2v, 15 detik, 720P: 22.500 → 24.750 Kredit; v2v, 5 detik, 1080P: 14.750 → 16.250 Kredit; v2v, 10 detik, 1080P: 29.500 → 32.500 Kredit; v2v, 15 detik, 1080P: 44.250 → 48.750 Kredit. Berlaku untuk order baru sejak tanggal ini; harga terbaru selalu ada di GET /models dan GET /pricing.
- 2026-11-22 [changed] Gaya Kartun bertokoh kini mendukung Konteks Terbaru: `style` = `kartun` / `kartun_cewek` / `kartun_cowok` / `kartun_hijab` + `news_context: true`: tokoh menunjuk tumpukan kartu sumber berita asli (media, judul, tanggal), foto asli berlisensi bebas tampil berbingkai polaroid di samping tokoh, riset hanya dari media tepercaya, dan pemeriksa fakta tiap kalimat. Harga = harga Motion Grafis + `news_context.extra_price`. Gaya ini tetap belum memakai `media` (foto/video sendiri).
- 2026-11-22 [changed] Kartun Cerita kini mendukung Konteks Terbaru: `style` = `cerita` + `news_context: true` di `POST /motion/scripts`: riset hanya dari media tepercaya, kartu sumber berita (nama media, judul, tanggal asli) di meja redaksi, foto asli berlisensi bebas di layar TV berbingkai, dan pemeriksa fakta tiap kalimat (tidak lolos = `rejected`). Harga = harga Kartun Cerita + `news_context.extra_price`. Gaya Kartun bertokoh (`kartun*`) belum mendukung `news_context`.
- 2026-11-22 [added] Motion Grafis: gaya Kartun Cerita: Gaya baru di `POST /motion/scripts`: `style` = `cerita` (MCP `motion_grafis_naskah(gaya="cerita")`). Dokumenter kartun bertutur ala TikTok: tokoh kepala bulat, lampu sorot, kamera bergerak, label/stempel/angka muncul saat kata diucapkan, logo perusahaan teknologi, semua di dalam area aman TikTok/Reels. Cocok untuk sejarah, kisah perusahaan & tokoh. Tambahan +500 Kredit per video untuk semua durasi & AI (`GET /motion/options` → `style_extra_price`). Suara khusus ElevenLabs: `voice` = `budi` (baru, hanya untuk gaya ini) atau `ayu` (`voices_for_style`). Gaya ini belum memakai `media`; bila dikirim, diabaikan dan naskah diberi catatan.
- 2026-11-22 [added] Motion Grafis: gaya Kartun bertokoh: Gaya baru di `POST /motion/scripts`: `style` = `kartun` (tokoh dipilih AI), `kartun_cewek`, `kartun_cowok`, atau `kartun_hijab` (MCP `motion_grafis_naskah(gaya=...)`). Satu tokoh kartun menjelaskan tema: mulut mengikuti suara, ikon 3D, kartu poin, teks per kata, semua di dalam area aman TikTok/Reels. Harga sama dengan gaya lain. Gaya ini belum memakai `media` (foto/video sendiri) dan `news_context`; bila dikirim, keduanya diabaikan dan naskah diberi catatan.
- 2026-11-22 [changed] Tab Update di halaman Developer: Catatan Perubahan pindah dari tab Ketentuan ke tab baru 🔔 Update. Update yang belum Anda baca diberi tanda angka di tab dan titik di tiap catatan; tanda hilang setelah tab dibuka. Isi tetap tersedia sebagai JSON di `GET /changelog`.
- 2026-11-22 [added] Grok 1.5 Full HD 15S · V9: Model baru `grok-1-5-full-hd-15s-v9`: video 15 detik 1080p dengan suara, dari teks saja atau dengan hingga 4 foto acuan (karakter, produk, hewan, latar) yang digabung jadi satu adegan. Rasio 9:16, 16:9, 1:1. Harga tetap per video, lihat `GET /models` & `GET /pricing`.
- 2026-11-22 [changed] Promo Pembukaan Open API untuk Omni Flash berakhir: Harga Omni Flash lewat API & MCP kembali ke harga reguler, sama dengan Web Studio: 10 detik dan `reference` 300 Kredit, 15 detik 500 Kredit per video (sebelumnya promo 100 dan 200 Kredit). Order yang sudah dibuat sebelum perubahan tetap memakai harga lama. Harga terbaru selalu tampil di `GET /models`.
- 2026-11-22 [changed] Media yang tidak dipakai mode kini ditolak: Order yang menyertakan `video` atau `audio` ke model/mode yang tidak memakainya kini ditolak `invalid_parameter` sebelum saldo dipotong (sebelumnya media itu diabaikan diam-diam dan order tetap jalan). Cek kolom `video`/`audio` per mode di `GET /models`.
- 2026-11-22 [added] Wan 3.0 Max · R5 (resmi langsung dari pembuat model): Model baru `wan-3-0-max-r5`: video hingga 30 detik dengan suara, mode `t2v`, `i2v` (1 foto awal), `f2f` (foto awal & akhir), `r2v` (hingga 10 foto referensi), dan `v2v` Edit Video (1 video acuan 2-15 detik + foto opsional; durasi hasil = durasi video acuan). Tarif per detik video (720p 2x, 1080p 4x); mode `v2v` dihitung detik video acuan x 2 karena detik acuan ikut diproses. Harga per varian di `GET /models` & `GET /pricing`.
- 2026-11-22 [added] Wan 3.0 Omni 30s · V8: Model baru `wan-3-0-omni-30s-v8`: teks/foto ke video atau referensi multi (hingga 10 foto + 3 video acuan, total maks 15 detik), durasi 5-30 detik, 480p/720p/1080p (1080p maks 15 detik). Harga tetap per video. Video acuan di bawah 720p dibesarkan otomatis.
- 2026-11-22 [added] Motion Grafis: pilihan Konteks Terbaru (`news_context`): Pilihan berbayar untuk topik berita & peristiwa terbaru di `POST /motion/scripts` (`news_context: true`; MCP `motion_grafis_naskah(konteks_terbaru=true)`): bahan hanya dari media tepercaya, foto asli berlisensi bebas bila ada, kartu sumber berita di video, dan tiap kalimat dicek faktanya. Tambahan harga per video (sama untuk semua durasi): haiku +3.000, sonnet +7.000, opus +10.000 Kredit (`ai: gemini` tidak didukung di mode ini); angka terbaru di `GET /motion/options` → `news_context`. Naskah mode ini yang tidak dibayar dibatasi 3 per hari per akun; menulis naskahnya ±1–3 menit. Tanpa `news_context` tidak ada yang berubah.
- 2026-11-21 [changed] MC HD+ 1080p: rasio hanya 9:16: `mc-hd-1080p-v2` kini hanya mendukung `aspect_ratio` 9:16. Rasio 16:9 sudah tidak didukung mesin render sejak 3 Nov 2026 (hasil selalu keluar tegak), jadi permintaan 16:9 sekarang ditolak `invalid_parameter` tanpa memotong saldo.
- 2026-11-21 [added] Motion Grafis: Video animasi grafis dari tema: `/motion/scripts` → `/motion/scripts/{id}/approve` → `GET /motion/{id}`. Naskah didahului riset internet otomatis; `style`: otomatis/flat/isometrik/grafik; foto/video/logo milik pengguna opsional (AI memilah logo, tangkapan layar, foto). Terbuka untuk semua akun developer aktif.
- 2026-11-21 [added] Video Faceless di API & MCP: Video narasi tanpa wajah dari tema: `/faceless/scripts` → `/faceless/scripts/{id}/approve` → `GET /faceless/{id}`. Naskah gratis & bisa diubah sebelum disetujui; Kredit dipotong saat approve, kembali otomatis bila gagal. Jenis berfakta didahului riset internet.
- 2026-11-19 [added] Semua model video katalog: Seluruh model video Muller AI kini terdaftar di API. Model yang sedang dimatikan tampil `status: unavailable` (harga muncul saat menyala) dan otomatis tersedia begitu dinyalakan; order ke model yang tidak tersedia ditolak `model_unavailable` tanpa potong saldo.
- 2026-11-19 [added] 30 model video: Kling 4.0/3.0/3.0 Turbo/2.6/2.5, MC Kling 2.6, Seedance 2.5/2.0 Mini, Wan 3.0 (termasuk Max, Hindia, Prime), Grok 1.5, Minimax H3, HappyHorse 1.1, Agnes 2.5, Veo 3.1 Fast, BetaMotion, Wan Motion. Pilih `mode` (t2v/i2v/f2f/r2v/v2v bila ada), `duration`, `resolution`. Harga & status mengikuti Web Studio; model bertanda perkiraan memakai saldo tahan.
- 2026-11-19 [added] Upscale & Face Swap: Upscale HD Cepat (`upscale-hd`), Upscale HD Wajah (`upscale-hd-face`), Upscale Pro High (`upscale-pro-high`), Upscale Pro Ultra (`upscale-pro-ultra`): 1 foto, tanpa prompt. Face Swap (`face-swap`): images[0] foto awal, images[1] foto wajah. Semuanya harga tetap per gambar.
- 2026-11-19 [added] 11 model gambar: Nano Banana Pro, Nano Banana 2.1, GPT Image 2.6 Flare/Sunburst (1K), GPT Image 2.5 Flare/Sunburst (2K), Seedream 4.5, Seedream 5.0 Lite, Seedream 5.0 Pro, Seedream 5.5, Grok Image 2.0. Pilih `resolution`, foto acuan opsional lewat `images`. Harga perkiraan per gambar: saldo ditahan saat order, biaya akhir dari pemakaian nyata, kelebihan dikembalikan otomatis (kekurangan, bila ada, dipotong). Rincian di billing.held/extra_charged & /ledger.
- 2026-11-16 [changed] Promo Pembukaan Open API: Omni Flash super murah: Omni Flash yang dipanggil lewat API: 10 detik 100 Kredit dan 15 detik 200 Kredit per video, tanpa watermark (semua mode). Harga promo tampil di GET /models (field promo & normal_price) dan dipotong otomatis saat order.
- 2026-11-16 [added] Open API Muller AI dirilis: Model: Omni Flash (text, start_frame, ingredients, reference), Muse, Muller Motion (30s & 23s), Lipsync HD. Fitur: Idempotency-Key, kode error task, batas waktu + refund otomatis, rincian tagihan per detik, info hasil (durasi & resolusi), mutasi saldo per task, webhook bertanda tangan dengan kirim ulang, hasil disimpan 7 hari.
