# Siap Ausbildung — checklist kandidat rilis V1.0
 
Status: **release candidate, belum dirilis**. Jangan menandai rilis final atau menggabungkan branch ke main sebelum bukti gate tersedia.
 
| Gate | Bukti yang harus diperiksa | Bukti V26 / QA2 |
|---|---|---|
| Kurikulum | 28 unit, 134 pelajaran/evaluasi, 1.358 latihan; sumber/kunci tetap sama | V26: 24/24 unit, seluruh 134 halaman dan 1.358 latihan dirender sesuai hitungan |
| Kualitas konten | Peninjau bilingual independen mengulas materi, penjelasan dan kesesuaian level; catat koreksi | Paket review independen QA2 disiapkan; belum ada persetujuan reviewer |
| Ausbildung | 18 modul, 72 soal, rubrik dan cadangan | V26: seluruh 18 modul dirender; unit dan browser lulus |
| Exam center | 5 paket, 60 slot soal objektif, 10 tugas terbuka, timeout dan hasil | V26: seluruh 20 halaman keterampilan dirender; unit dan browser lulus |
| UX dan aksesibilitas | 320px, tema terang/gelap, keyboard, axe, pembacaan layar dan pemeriksaan visual | 320px, resume/tema, axe terang/gelap V25 lulus; pemeriksaan visual/pembaca layar terbuka |
| PWA | Instalasi, offline, pembaruan, pemulihan cache dan audio di perangkat | V26 offline/update/multi-tab lulus; perangkat nyata terbuka |
| Penyimpanan | Cadangan valid/rusak, quota, perubahan antar-tab, pemulihan | Browser V25 lulus: konflik antar-tab, backup invalid/valid, penyimpanan rusak |
| Performa | Catat waktu muat pertama/ulang, ukuran shell, respons interaksi di perangkat target dan jaringan terbatas | V26: 1.925.690 byte mentah, 75 file unik; QA2 menambah pengukuran emulasi jaringan/CPU; Android fisik terbuka |
| CI penuh | Lint, validasi data, parity, precache, unit, mutation, coverage, browser | QA1 lint/data/parity/precache/unit/mutation/coverage lulus; suite browser penuh belum terkonfirmasi |
| CI khusus | Workflow Siap Ausbildung release checks, laporan dan trace jika gagal | V26: 24/24 unit dan 26/26 browser lulus; QA2 menambah pengujian aksesibilitas dan performa, hasil ulang terbuka |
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
