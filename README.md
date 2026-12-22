# Quran Data API

API berbasis Express.js untuk mengakses data Al-Qur’an dalam format JSON. API menyediakan daftar surah, ayat per surah, pembagian juz, ayat tunggal, dan pencarian teks.

## Fitur

- Daftar 114 surah dan detail ayatnya.
- Daftar 30 juz dan ayat yang termasuk di setiap juz.
- Akses ayat berdasarkan nomor global 1–6236.
- Pencarian pada teks Arab, transliterasi, dan terjemahan Indonesia.
- Root `/` dan `/api` menampilkan panduan endpoint dalam JSON.
- Respons error dan pemeriksaan kesehatan layanan dalam JSON.
- CORS terbuka untuk aplikasi klien.

## Menjalankan secara lokal

Pasang dependency:

```bash
npm install
```

Jalankan server untuk pengembangan:

```bash
npm run dev
```

Atau jalankan server standar:

```bash
npm start
```

Buka `http://localhost:3000/` untuk melihat panduan API berbentuk JSON. Pemeriksaan kesehatan tersedia di `http://localhost:3000/health`.

## Endpoint

Semua endpoint di bawah menggunakan metode `GET` dan mengembalikan JSON.

| Endpoint                      | Kegunaan                           |
| ----------------------------- | ---------------------------------- |
| `/`                           | Panduan API dalam JSON             |
| `/api`                        | Panduan API dalam JSON             |
| `/health`                     | Status layanan                     |
| `/api/surahs`                 | Daftar surah dengan pagination     |
| `/api/surahs/:number`         | Detail surah dan semua ayatnya     |
| `/api/juz`                    | Daftar juz dan jumlah ayat per juz |
| `/api/juz/:number`            | Semua ayat dalam satu juz          |
| `/api/ayahs/:globalNumber`    | Satu ayat berdasarkan nomor global |
| `/api/search?q=kata&limit=25` | Pencarian teks ayat                |

### Daftar surah

```bash
curl "http://localhost:3000/api/surahs?limit=10&offset=0"
```

Parameter `limit` memiliki nilai bawaan 25 dan rentang 1–114. `offset` memiliki nilai bawaan 0 dan harus berupa bilangan bulat nol atau lebih.

Respons berisi `total`, `limit`, `offset`, dan `data`. Setiap item `data` memuat ringkasan surah tanpa daftar ayat.

### Detail surah

```bash
curl "http://localhost:3000/api/surahs/1"
```

Respons surah memuat nomor, nama Latin, nama Arab, arti nama, kategori wahyu, jumlah ayat, rentang juz dan halaman, serta daftar ayat. Setiap ayat memuat nomor lokal, nomor global, juz, halaman, teks Arab, transliterasi, terjemahan, dan audio.

### Daftar dan detail juz

```bash
curl "http://localhost:3000/api/juz"
curl "http://localhost:3000/api/juz/1"
```

Daftar juz memberikan jumlah ayat untuk setiap juz. Detail juz memuat ayat satu per satu beserta nomor surah, nomor ayat, teks Arab, transliterasi, terjemahan, dan URL audio.

### Ayat berdasarkan nomor global

```bash
curl "http://localhost:3000/api/ayahs/1"
curl "http://localhost:3000/api/ayahs/6236"
```

Nomor ayat global harus berupa bilangan bulat antara 1 dan 6236.

### Pencarian

```bash
curl "http://localhost:3000/api/search?q=rahmat&limit=10"
```

Parameter `q` wajib berisi 2–100 karakter. Pencarian memeriksa teks Arab, transliterasi, dan terjemahan Indonesia. `limit` memiliki nilai bawaan 25 dan rentang 1–100. Respons berisi query, jumlah semua kecocokan, dan daftar hasil sesuai batas limit.

### Bentuk error

Parameter yang tidak valid menghasilkan status `400`. Data atau route yang tidak ditemukan menghasilkan status `404`.

```json
{
  "error": "Route tidak ditemukan.",
  "path": "/route-yang-tidak-ada"
}
```

## Struktur proyek

```text
.
├── data/
│   ├── juz/                 # Berkas JSON 01.json sampai 30.json
│   └── surahs/              # Berkas JSON 001-*.json sampai 114-*.json
├── src/
│   ├── app.js               # Pembuatan dan ekspor aplikasi Express
│   ├── data/                # Pembacaan JSON dan akses data
│   ├── middleware/          # Penanganan error
│   ├── routes/              # Route handler dan registrasi route
│   ├── server/index.js      # Entry point untuk menjalankan server lokal
│   ├── services/            # Logika aplikasi
│   └── utils/               # Validasi dan utilitas HTTP
├── package.json
├── package-lock.json
└── vercel.json
```

Folder `data/` hanya berisi JSON surah dan juz. Tidak ada berkas indeks atau metadata terpisah di folder tersebut. Repository membaca berkas berdasarkan pola nama dan urutan nomor saat aplikasi dimulai. Setelah data diubah, mulai ulang server atau deploy ulang agar perubahan dimuat.

Berkas surah menggunakan nama seperti `001-al-faatiha.json`. Berkas juz menggunakan nama dua digit seperti `01.json`. Struktur dan bentuk field dapat dilihat langsung pada berkas di folder `data/`.