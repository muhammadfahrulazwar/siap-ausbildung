# Siap Ausbildung — lokalisasi Indonesia (tahap awal)

Target: kursus A1–B2 yang ringan, dapat diinstal sebagai PWA Android, tanpa server atau akun. Pertahankan mesin belajar, audio Jerman, ID, urutan array, jawaban dan lisensi upstream.

## Status

Folder ini adalah staging terjemahan, **belum dimuat oleh aplikasi**. Bahasa Indonesia belum menjadi pilihan pada layar pengaturan. Jangan menyalin draf ke jalur runtime sebelum menyelesaikan seluruh file overlay terkait. Branch main tidak diubah.

### File modul yang diterjemahkan dalam batch ini

- `complete/curriculum-index.js` — 7 entri.
- `complete/library-a1.js` — 1 entri.
- `complete/library-a2.js` — 1 entri.
- `complete/library-b1.js` — 1 entri.
- `complete/library-b2.js` — 1 entri.
- `complete/writing.js` — 6 entri.
- `complete/phonetics.js` — 4 entri.

### Draf parsial

- `drafts/a1-u01-l1.js`: judul unit pertama dan satu pelajaran A1 (sapaan, pemesanan, pengantar posisi kata kerja, kosakata, dialog dan latihan). Gabungkan ke file utuh `a1-01.js` setelah sisa materi diterjemahkan.
- `drafts/ui-id.js`: 108 string UI awal. Belum seluruh kamus antarmuka; pertahankan placeholder, kunci, dan bentuk plural sesuai id-ID ketika melengkapi.

## Integrasi berikutnya

1. Lengkapi file overlay sesuai cakupan referensi upstream. Daftarkan `id: "id-ID"` pada `LOCALE` dan `{ code: "id", flag: "🇮🇩", name: "Bahasa Indonesia", hidden: true }` pada `ALL_LANGS` di `assets/js/i18n.js`.
2. Pindahkan hanya file yang utuh ke `data/i18n/id/`; sesuaikan latihan terjemahan Indonesia/Jerman dengan penilaian, jangan mengubah jawaban inti Jerman. Jangan memublikasikan materi yang belum ditinjau.
3. Lengkapi `data/i18n/ui-id.js`, muat pada `index.html` dan `sw.js` mengikuti pola upstream. Ubah branding Siap Ausbildung, manifest, homepage, metadata dan 404 secara konsisten. Jangan menghapus C1/C2 dari engine sebelum memastikan seluruh rute, validasi dan referensi aman; tampilkan A1–B2 sebagai fokus belajar. Untuk rilis awal, pertimbangkan hanya level yang sudah dilokalkan dengan lengkap; jangan memalsukan cakupan.
4. Jalankan `npm ci` (Node 24), `npx playwright install chromium`, `node scripts/parity.mjs id`, `node scripts/validate.mjs id` saat seluruh overlay siap, `node scripts/check_swversion.mjs --napraw`, `npm run check:precache`, `npm run lint`, `npm test`, `npm run test:dom`. Uji mode offline, suara Jerman, progres, backup, mobile portrait serta pemasangan PWA pada Android. Baru hapus hidden bila cakupan dan hasil pengujian benar-benar memenuhi syarat.
5. Ujian bawaan adalah simulasi B1 tidak resmi; persiapan B2 membutuhkan latihan empat keterampilan dan evaluasi khusus B2. Tautkan materi resmi Goethe-Institut tanpa menyalin materi tanpa izin.

## Kualitas dan atribusi

Terjemahan awal berbasis file Inggris dalam commit upstream `88d70ca7ab2aafe9c9d5479b6445e6d18afb8af1`, dengan catatan perbandingan bahasa disesuaikan untuk penutur Indonesia. Belum ditinjau pengajar Jerman atau diuji dalam browser. Jangan menggunakan status tahap awal ini sebagai bukti kesiapan B2.

Sumber: “Deutsch lernen” oleh Andrea Bonacci, [repository asli](https://github.com/AndreaBonn/lerne-deutsch), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Konten adaptasi di folder ini juga dirilis dengan CC BY-SA 4.0, tanpa mengubah atribusi atau lisensi pihak ketiga. Kode upstream MIT; font mengikuti lisensi masing-masing.
