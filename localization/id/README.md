# Siap Ausbildung — lokalisasi Indonesia

Aplikasi di [`/belajar/`](../../belajar/) memuat kurikulum A1–B2 dari `complete/` bersama data dan kunci jawaban Jerman dari `data/core/`. Pada kandidat beta, cakupannya meliputi 28 unit, 106 pelajaran utama, 28 evaluasi, 1.358 latihan dan 1.268 entri kosakata. Penjelasan, konteks, tulisan dan glosarium diadaptasi untuk penutur Indonesia. Gunakan [panduan pengguna](../../belajar/README.md) dan [checklist beta](../../docs/SIAP_RELEASE_CHECKLIST.md) untuk status terkini.

`complete/` berisi overlay yang digunakan aplikasi Indonesia. `drafts/` menyimpan prototipe awal. Pertahankan ID, struktur bidang, urutan pilihan dan kunci sumber saat memperbaiki overlay. Jalankan regresi `tests/unit/siap-*.test.mjs` dan `tests/dom/siap-*.spec.js`, lalu perbarui cache jika aset runtime berubah.

Jalankan `node scripts/siap-review-packet.mjs` untuk menghasilkan inventaris peninjauan. Ikuti [protokol penerimaan](../../docs/SIAP_INDEPENDENT_ACCEPTANCE.md) untuk memvalidasi materi secara independen dan mencatat keputusan per ID.

Adaptasi dari “Deutsch lernen” oleh Andrea Bonacci. Materi adaptasi dirilis dengan CC BY-SA 4.0. Atribusi dan lisensi pihak ketiga tetap berlaku. [Repositori sumber](https://github.com/AndreaBonn/lerne-deutsch) · [Lisensi materi](https://creativecommons.org/licenses/by-sa/4.0/) · [Pemberitahuan lisensi](../../LICENSE-CONTENT).
