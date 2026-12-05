# Siap Ausbildung — checklist kandidat beta dan V1.0

Kandidat V29 masih memerlukan verifikasi rilis dan penerimaan manusia. V29 adalah versi cache aplikasi.

| Pemeriksaan | Bukti teknis dan penerimaan yang tersisa |
|---|---|
| Kurikulum dan penilaian | 28 unit, 106 pelajaran, 28 evaluasi, 1.358 latihan dan 1.268 entri kosakata. Regresi memeriksa struktur overlay serta penerimaan kunci asli. Pohon Git `data/` identik dengan `main`. |
| Bahasa dan pedagogi | Inventaris peninjauan tersedia. Peninjau bilingual independen perlu menilai materi, jawaban alternatif, rubrik dan kesesuaian level pada commit kandidat. |
| Ausbildung dan ujian | Audit browser membuka 18 modul persiapan dan 20 halaman keterampilan di lima paket. Uji perubahan jawaban, pengiriman otomatis saat waktu habis, skor, draf dan rubrik. |
| Aksesibilitas | Regresi V29 lulus pemeriksaan keyboard, landscape serta axe tema terang dan gelap. Periksa TalkBack, zoom 200%, fokus dan sentuhan di perangkat. |
| Instalasi, offline dan pembaruan | Regresi memeriksa isi cache, akses offline, penggantian cache, progres dan peringatan antar-tab. Uji pemasangan serta pembaruan dari V28 di Android fisik. |
| Progres dan cadangan | Regresi memeriksa konflik antar-tab, data yang tidak terbaca, batas ukuran, pemulihan dan kegagalan penyimpanan. Gunakan data fiktif untuk uji beta. |
| Audio | Regresi V29 lulus untuk rekaman, pemutaran offline dan jalur TTS dengan suara simulasi. Uji keluaran suara Jerman pada perangkat. |
| Performa | Median Chromium Pixel 5 emulasi membaik dari 10,154 ke 9,611 detik untuk pembukaan pertama. Pengukuran jaringan seluler dan Android fisik masih terbuka. |
| CI dan lisensi | Kedua workflow harus hijau pada commit kandidat atau pohon merge yang identik. Verifikasi atribusi Andrea Bonacci, lisensi kode dan materi, dan pemberitahuan pihak ketiga sebelum menyetujui rilis. |
| Persetujuan | Catat persetujuan maintainer, peninjau bilingual dan penerimaan perangkat. Jalankan uji cepat pada URL tujuan sebelum pengumuman beta. Persetujuan untuk tag V1.0 dilakukan terpisah. |

## Pemeriksaan lokal

Gunakan Node.js 24, npm dan uv. Jalankan kedua workflow GitHub Actions untuk laporan dan artefak.

```sh
npm ci
npx playwright install --with-deps chromium
npm run lint
npm run validate
npm run check:porting -- --all
npm run parity
npm run check:precache
npm run check:swversion
npm test
npm run test:mutations
node scripts/coverage.mjs --min 99
npm run test:dom
node scripts/siap-shell-report.mjs
node scripts/siap-review-packet.mjs
```

Untuk menjalankan pemeriksaan fokus, gunakan `node --test tests/unit/siap-*.test.mjs` dan `npx playwright test tests/dom/siap-*.spec.js`. Keduanya juga tercakup dalam suite lengkap.

## Rencana peluncuran beta

1. Saat peninjauan, simpan commit kandidat pada cabang PR yang terpisah dari sumber publik GitHub Pages. Saat persiapan V29, Pages mengambil root dari `localization/id-v1` dan melayani V28 (`38927b2`). Setiap push ke cabang tersebut dapat memperbarui situs publik.
2. Terbitkan kandidat pada origin HTTPS terpisah untuk penerimaan. Sajikan pohon statis lengkap dari commit kandidat dan gunakan rute `/belajar/` agar aset bersama, manifest dan service worker bekerja. Uji menggunakan cadangan fiktif. Progres browser terikat pada origin, jadi gunakan ekspor dan impor jika penguji perlu memindahkan data antar-host.
3. Setelah kedua CI serta penerimaan manusia lulus, minta maintainer menyetujui SHA calon beta, URL, waktu peluncuran, penanggung jawab triase dan SHA pemulihan. Catat SHA publik yang aktif, versi cache dan hasil uji cepat sebelum deploy. Setelah persetujuan, promosikan SHA yang diuji, periksa hasil deployment Pages dan jalankan uji cepat di URL publik. Umumkan beta setelah uji cepat lulus.
4. Triage laporan beta berdasarkan dampak. Kehilangan progres, halaman yang gagal dimuat, kerusakan kunci atau penilaian, atau cache yang gagal diperbarui memerlukan penghentian promosi dan evaluasi rollback. Persetujuan dan tag V1.0 mengikuti [protokol penerimaan](./SIAP_INDEPENDENT_ACCEPTANCE.md).

## Uji cepat setelah deployment

- Buka `/belajar/` dengan profil baru. Periksa HTTPS, dashboard A1–B2, satu latihan dan penilaian di tiap level, lalu buka satu evaluasi B2.
- Coba penempatan, kartu FSRS yang jatuh tempo, ulangi satu kesalahan, dan selesaikan kuis serta rubrik dari satu modul Ausbildung.
- Buka keempat keterampilan pada satu paket ujian. Amati waktu habis, skor dan pembahasan, lalu muat ulang draf menulis atau berbicara.
- Uji tema, fokus keyboard, tampilan sempit, pemasangan, pemutaran audio dan fallback TTS. Tunggu cache teks aktif, putar satu rekaman, lalu uji ulang dari jaringan offline.
- Dari versi sebelumnya pada origin yang sama, ekspor cadangan fiktif, terapkan pembaruan PWA, periksa progres dan peringatan di tab kedua, lalu muat ulang kedua tab. Uji impor valid dan pastikan berkas rusak tidak mengganti progres.
- Catat SHA, versi cache, URL, model perangkat, OS dan browser. Simpan bukti dengan data fiktif.

## Pemulihan

Hentikan pengumuman beta dan rekam masalah serta SHA yang terdampak. Setelah maintainer menyetujui, terbitkan commit pemulihan yang mengembalikan aset ke versi terakhir yang lulus dan memakai versi cache baru yang belum pernah dipakai. Gunakan riwayat Git biasa agar perubahan dapat diaudit. Pertahankan kunci penyimpanan, data pengguna, dan langkah ekspor JSON. Verifikasi pembaruan dari profil yang telah membuka versi bermasalah, startup offline, pemulihan cadangan dan uji cepat URL publik sebelum mengumumkan pemulihan.
