# Siap Ausbildung — checklist kandidat rilis V1.0
 
Status: **release candidate, belum dirilis**. Jangan menandai rilis final atau menggabungkan branch ke main sebelum bukti gate tersedia.
 
| Gate | Bukti yang harus diperiksa | Bukti QA1 / V26 |
|---|---|---|
| Kurikulum | 28 unit, 134 pelajaran/evaluasi, 1.358 latihan; sumber/kunci tetap sama | 23/23 unit V25 lulus; browser A1–B2 lulus |
| Kualitas konten | Peninjau bilingual independen mengulas materi, penjelasan dan kesesuaian level; catat koreksi | Terbuka |
| Ausbildung | 18 modul, 72 soal, rubrik dan cadangan | Unit dan browser V25 lulus |
| Exam center | 5 paket, 60 slot soal objektif, 10 tugas terbuka, timeout dan hasil | Unit dan browser V25 lulus |
| UX dan aksesibilitas | 320px, tema terang/gelap, keyboard, axe, pembacaan layar dan pemeriksaan visual | 320px, resume/tema, axe terang/gelap V25 lulus; pemeriksaan visual/pembaca layar terbuka |
| PWA | Instalasi, offline, pembaruan, pemulihan cache dan audio di perangkat | QA1 offline dan update lulus; V26 multi-tab perlu uji; perangkat nyata terbuka |
| Penyimpanan | Cadangan valid/rusak, quota, perubahan antar-tab, pemulihan | Browser V25 lulus: konflik antar-tab, backup invalid/valid, penyimpanan rusak |
| Performa | Catat waktu muat pertama/ulang, ukuran shell, respons interaksi di perangkat target dan jaringan terbatas | QA1: 1.924.215 byte mentah, 75 file unik; latensi perangkat nyata terbuka |
| CI penuh | Lint, validasi data, parity, precache, unit, mutation, coverage, browser | QA1 lint/data/parity/precache/unit/mutation/coverage lulus; suite browser penuh belum terkonfirmasi |
| CI khusus | Workflow Siap Ausbildung release checks, laporan dan trace jika gagal | QA1 23/23 unit dan 21/21 browser lulus; V26 menambah cakupan seluruh halaman, hasil ulang terbuka |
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
 
Versi V26 adalah nomor cache/iterasi, bukan tag semver produk. Tag V1.0 hanya setelah gate selesai. Pertahankan `localization/id-v1` sampai review. Sebelum deploy, cadangkan progres penguji, uji update dari versi sebelumnya, verifikasi URL publik dan dokumentasikan rollback ke commit sebelumnya dengan cache baru jika perlu. Jangan mengubah baseline tes, menghapus tes gagal, atau mengklaim pemeriksaan manusia yang belum dilakukan.
