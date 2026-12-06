# Visibilitas pencarian Siap Ausbildung

Halaman utama Siap Ausbildung adalah [kursus berbahasa Indonesia](https://muhammadfahrulazwar.github.io/siap-ausbildung/belajar/). [Akar situs](https://muhammadfahrulazwar.github.io/siap-ausbildung/) tetap menyediakan kursus Deutsch lernen multibahasa dan menautkan ke versi Indonesia. Kedua halaman menggunakan URL kanonis masing-masing dan tercantum dalam [sitemap](https://muhammadfahrulazwar.github.io/siap-ausbildung/sitemap.xml). Halaman pemulihan dan 404 menggunakan `noindex`. Tampilan pelajaran yang dibuka dari dalam aplikasi tidak dicantumkan sebagai halaman terpisah.

## Metadata repositori GitHub

Di **About → Edit** pada repositori Siap Ausbildung, gunakan metadata berikut jika akun memiliki izin administrasi.

| Bidang | Nilai |
| --- | --- |
| Description | Belajar bahasa Jerman A1–B2 gratis untuk persiapan Ausbildung di Jerman. Materi berbahasa Indonesia, latihan, simulasi mini, dan akses offline. |
| Website | https://muhammadfahrulazwar.github.io/siap-ausbildung/belajar/ |
| Topics | `ausbildung`, `belajar-bahasa-jerman`, `german-language`, `language-learning`, `indonesia`, `progressive-web-app`, `offline-first` |

Pratinjau tautan situs memakai PNG di `assets/og/siap-ausbildung.png`. Pratinjau tautan repositori GitHub diatur terpisah di **Settings → General → Social preview**. Pemilik dapat mengunggah PNG yang sama di sana. Untuk membuat ulang PNG, jalankan `npm ci`, `npx playwright install chromium`, lalu `node scripts/build_siap_og.mjs`. [Tentang topik GitHub](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics) · [Pratinjau repositori](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview)

## Google Search Console

1. Setelah calon rilis disetujui dan dipublikasikan, buat properti **URL prefix** dengan alamat `https://muhammadfahrulazwar.github.io/siap-ausbildung/`, termasuk garis miring terakhir. Properti ini mencakup kedua halaman. [Tambahkan properti](https://support.google.com/webmasters/answer/34592)
2. Pilih verifikasi **HTML file**. Tambahkan file yang diberikan Google, tanpa perubahan, ke akar sumber GitHub Pages yang disetujui. Pastikan URL file di bawah `/siap-ausbildung/` memberikan HTTP 200 tanpa login, lalu klik **Verify**. Alternatifnya, gunakan **HTML tag** dari akun pemilik di dalam `<head>` pada `index.html` di akar situs. Pertahankan file atau tag setelah verifikasi. [Verifikasi kepemilikan](https://support.google.com/webmasters/answer/9008080)
3. Buka **Sitemaps** dan kirim `sitemap.xml`. Gunakan **URL Inspection → Test live URL** untuk kedua halaman dan periksa URL kanonis yang dilaporkan. Pengajuan sitemap dan permintaan pengindeksan tidak menjamin halaman masuk indeks. [Kirim sitemap](https://support.google.com/webmasters/answer/7451001) · [Periksa URL](https://support.google.com/webmasters/answer/9012289)

## Bing Webmaster Tools

1. Tambahkan `https://muhammadfahrulazwar.github.io/siap-ausbildung/`. Impor properti Search Console yang sudah terverifikasi jika tersedia. Untuk penambahan manual, ikuti metode verifikasi yang ditawarkan Bing, seperti menyimpan `BingSiteAuth.xml` di akar proyek atau menambahkan tag yang diberikan Bing ke `<head>` pada `index.html`. Pastikan metode yang dipilih dapat diakses secara publik sebelum menekan **Verify**. [Tambahkan dan verifikasi situs](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)
2. Di **Sitemaps**, kirim URL sitemap lengkap. Periksa hasil pengambilan sitemap dan inspeksi kedua URL kanonis. [Sitemap Bing](https://www.bing.com/webmasters/help/sitemaps-3b5cf6ed)

GitHub Pages menerbitkan proyek ini di bawah `/siap-ausbildung/`. Aturan `robots.txt` berlaku di akar host, sehingga file pada subdirektori proyek tidak mengatur perayapan. Gunakan pengajuan sitemap langsung pada kedua dashboard. Pemilik melakukan verifikasi dengan akun masing-masing dan menambahkan hanya file atau tag verifikasi yang benar-benar dikeluarkan oleh dashboard. [Cakupan robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt)

## Pemeriksaan rilis

- Jalankan `node scripts/check_ogtags.mjs` untuk memeriksa kanonis, kartu sosial, data terstruktur, dan cakupan sitemap.
- Jika halaman akar atau `belajar/` diubah, jalankan `node scripts/check_swversion.mjs --napraw` dan `node scripts/siap-release.mjs --write` sesuai halaman yang diubah. Kedua skrip menjaga agar cache yang sudah terpasang mengenali pembaruan.
- Sesudah penerbitan disetujui, periksa respons langsung untuk sitemap, kedua URL kanonis, dan PNG kartu sosial. Gunakan [Schema Markup Validator](https://validator.schema.org/) untuk memeriksa `WebApplication`. Data tersebut menjelaskan aplikasi gratis tanpa menyatakan rating, ulasan, atau kelayakan hasil kaya.
