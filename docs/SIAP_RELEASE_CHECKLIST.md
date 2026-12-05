# Siap Ausbildung — checklist kandidat rilis V1.0
 
Status: **release candidate, belum dirilis**. Jangan menandai rilis final atau menggabungkan branch ke main sebelum bukti gate tersedia.
 
| Gate | Bukti yang harus diperiksa | Status awal V25 |
|---|---|---|
| Kurikulum | 28 unit, 134 pelajaran/evaluasi, 1.358 latihan; sumber/kunci tetap sama | Tes regresi tersedia; unit V24 lulus |
| Kualitas konten | Peninjau bilingual independen mengulas materi, penjelasan dan kesesuaian level; catat koreksi | Terbuka |
| Ausbildung | 18 modul, 72 soal, rubrik dan cadangan | Unit V24 lulus; browser belum dikonfirmasi |
| Exam center | 5 paket, 60 slot soal objektif, 10 tugas terbuka, timeout dan hasil | Unit V24 lulus; browser belum dikonfirmasi |
| UX dan aksesibilitas | 320px, tema terang/gelap, keyboard, axe, pembacaan layar dan pemeriksaan visual | Tes tersedia; belum dikonfirmasi |
| PWA | Instalasi, offline, pembaruan, pemulihan cache dan audio di perangkat | Tes tersedia; perangkat nyata terbuka |
| Penyimpanan | Cadangan valid/rusak, quota, perubahan antar-tab, pemulihan | Tes V25 ditambahkan |
| Performa | Catat waktu muat pertama/ulang, ukuran shell, respons interaksi di perangkat target dan jaringan terbatas | Terbuka |
| CI penuh | Lint, validasi data, parity, precache, unit, mutation, coverage, browser | V24 belum selesai saat inspeksi; V25 perlu bukti |
| CI khusus | Workflow Siap Ausbildung release checks, laporan dan trace jika gagal | Ditambahkan V25 |
| Dokumentasi | Panduan pengguna, batas kemampuan, privasi dan atribusi | Ditambahkan V25 |
| Rilis | Tinjau diff, pastikan tidak ada masalah pemblokir, persetujuan maintainer, tag/rilis/deploy dan smoke test URL publik | Terbuka |
 
## Menjalankan pemeriksaan lokal
 
Gunakan Node.js 24, npm dan uv (untuk tes tooling upstream).
 
```sh
npm ci
npx playwright install --with-deps chromium
npm run lint
npm run validate
npm run parity
npm run check:precache
npm test
npm run test:mutations
node scripts/coverage.mjs --min 99
npm run test:dom
```
 
Pemeriksaan fokus tanpa menggantikan suite penuh:
 
```sh
node --test tests/unit/siap-*.test.mjs
npx playwright test tests/dom/siap-*.spec.js
npm run serve -- 8123
```
 
Buka http://localhost:8123/belajar/ untuk pengujian manual. Uji satu sesi latihan di setiap level, satu modul Ausbildung, seluruh alur empat keterampilan, backup/restore, cache offline, instalasi Chrome Android, mode terang/gelap, zoom 200%, orientasi landscape dan keyboard. Catat model perangkat, browser, commit, langkah reproduksi dan hasil; jangan menganggap headless Chromium sebagai bukti pengujian perangkat fisik.
 
## Keputusan rilis
 
Versi V25 adalah nomor cache/iterasi, bukan tag semver produk. Tag V1.0 hanya setelah gate selesai. Pertahankan `localization/id-v1` sampai review. Sebelum deploy, cadangkan progres penguji, uji update dari versi sebelumnya, verifikasi URL publik dan dokumentasikan rollback ke commit sebelumnya dengan cache baru jika perlu. Jangan mengubah baseline tes, menghapus tes gagal, atau mengklaim pemeriksaan manusia yang belum dilakukan.
