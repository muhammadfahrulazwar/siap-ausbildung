# Siap Ausbildung — pratinjau Indonesia
Aplikasi web mobile-first tanpa server. Ini adalah **pratinjau**, bukan lokalisasi seluruh Deutsch lernen dan bukan kursus lengkap atau sertifikasi B2.

- 16 materi pengantar (4 per level A1–B2), 64 soal pilihan ganda, contoh Jerman/Indonesia, latihan menyimak, berbicara, menulis.
- 16 bacaan pendek dan 4 bacaan panjang dari kursus asli dengan glosarium Indonesia. Pertanyaan dan jawaban Jerman asli dipertahankan.
- 5 tugas menulis A1–B2 dari kursus asli, 4 set fonetik, serta pelajaran A1 asli pertama.
- Rekaman asli ketika tersedia; TTS Jerman dari perangkat untuk kalimat tambahan. Tidak ada penilaian suara otomatis.
- PWA dengan cache materi teks. Audio asli dicache setelah dimuat penuh; ketersediaan offline bergantung pada perangkat dan kuota penyimpanan.
- Progres lokal, cadangan JSON, tanpa akun. Progres terpisah dari aplikasi asli.
- Materi resmi ujian hanya ditautkan, tidak disalin. Pratinjau tidak menggantikan kursus atau evaluasi B2.

## Jalankan
Aktifkan GitHub Pages dari branch yang berisi folder ini, root (/). Buka `/siap-ausbildung/belajar/`. Atau dari root repo jalankan `node scripts/serve.mjs 8080`, buka `http://localhost:8080/belajar/`. Setelah halaman terbuka melalui HTTPS, pasang dari menu Chrome Android.

## Pengujian
`node scripts/test-id-preview.mjs` memeriksa struktur materi, jawaban, glosarium terhadap data asli, cakupan cache shell, dan manifest. Pengujian browser nyata masih diperlukan. Aplikasi upstream pada root tidak diubah.

## Atribusi
“Deutsch lernen” oleh Andrea Bonacci, https://github.com/AndreaBonn/lerne-deutsch. Kode asli MIT. Materi asli dan adaptasi lokal CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/. Lisensi pihak ketiga tetap berlaku; lihat LICENSE dan LICENSE-CONTENT. Materi pengantar tambahan oleh Siap Ausbildung dirilis dengan CC BY-SA 4.0; kode antarmuka pratinjau MIT.

## Pekerjaan belum selesai
Lokalisasi penuh antarmuka 962+ kunci dan semua pelajaran asli A1–B2, ulasan pengajar, integrasi native dengan mesin asli, dan simulasi ujian B2 empat modul. Jangan menyebut rilis ini sebagai terjemahan 100%.
