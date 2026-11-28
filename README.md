# Profesionalisme TIK — Video Animasi Edukasi (Remotion)

Video 2D ±5 menit, Full HD 1920×1080, 30 fps, bahasa Indonesia, 3 tokoh (Syifa, Talitha, Nadya) yang tampil konsisten.
Seluruh visual digambar dengan SVG + React, jadi tidak butuh aset gambar.

## Cara pakai (di VS Code)

```bash
npm install
pip install edge-tts
npm run voice      # membuat public/audio/s01.mp3 ... s20.mp3
npm run dev        # pratinjau di Remotion Studio (browser)
npm run render     # hasil: out/profesionalisme-tik.mp4 (1920x1080)
```

Butuh Node.js 18+ dan Python 3.9+ (Python hanya untuk membuat suara).
Tanpa file audio, video tetap bisa dipratinjau (tanpa suara, durasi diperkirakan).
Setelah audio dibuat, durasi tiap adegan otomatis mengikuti panjang suara.

## Struktur

```
src/script.json       narasi + pembicara tiap segmen (satu-satunya sumber teks)
src/config.ts         ukuran, warna, judul, nama kelompok, subtitle, musik latar
src/timeline.ts       urutan adegan + jeda; durasi dihitung dari audio
src/Characters.tsx    desain 3 tokoh (warna hijab & baju dikunci di LOOK)
src/Backgrounds.tsx   kampus, lab komputer, ruang diskusi, dunia digital
src/Icons.tsx         ikon: gembok, perisai, centang, timbangan, dll.
src/widgets.tsx       layar presentasi, kompas, peta, timbangan, jendela kode
src/scenes/part1..4   10 adegan
scripts/generate_voice.py   pembuat suara voice-over
```

## Suara tiga tokoh

Edge TTS hanya menyediakan satu suara perempuan Indonesia (`id-ID-GadisNeural`),
jadi Syifa, Talitha, dan Nadya dibedakan lewat pitch dan kecepatan (lihat `EDGE` di skrip).
Untuk suara yang benar-benar berbeda, pakai Google Cloud TTS:

```bash
pip install google-cloud-texttospeech
# set GOOGLE_APPLICATION_CREDENTIALS ke file kredensial Anda
set TTS_PROVIDER=google        # Windows   (Mac/Linux: export TTS_PROVIDER=google)
python scripts/generate_voice.py --force
```
Periksa jenis kelamin tiap nama suara di konsol Google dan ubah `GOOGLE` bila perlu.
Pembagian pengisi suara mengikuti kolom `speaker` di `src/script.json` (tidak ada yang tertukar).

## Musik latar

Letakkan musik instrumental bebas hak cipta di `public/audio/bgm.mp3`,
lalu ubah `USE_BGM = true` di `src/config.ts` (volume default 0.09 agar tidak mengganggu narasi).

## Pengaturan cepat (src/config.ts)

- `SHOW_SUBTITLES = true` menampilkan teks narasi di bagian bawah layar.
- `GROUP_NAME` mengganti identitas kelompok di kartu penutup.
- Ubah teks narasi di `src/script.json`, lalu jalankan `npm run voice -- --force`.

## Catatan

- Versi paket Remotion dikunci ke `4.0.290`. Jika `npm install` gagal, ganti SEMUA paket `remotion`/`@remotion/*`
  di `package.json` ke versi yang sama (cek `npx remotion versions` atau npm), jangan dicampur.
- Font memakai Poppins bila terpasang di komputer, jika tidak otomatis memakai Segoe UI/Arial.
- Kode sudah lolos pengecekan tipe TypeScript, tetapi belum dirender di lingkungan pembuatnya,
  jadi posisi elemen mungkin perlu sedikit disetel setelah Anda melihat pratinjau.
