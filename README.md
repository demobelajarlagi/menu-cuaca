# Menu Cuaca — Kedai Kopi Senja

Aplikasi web statis yang menampilkan **3 rekomendasi menu** berdasarkan cuaca saat ini.

- Cuaca diambil dari [Open-Meteo](https://open-meteo.com) (tanpa API key) memakai lokasi browser; jika izin ditolak, default Jakarta.
- Jika cuaca otomatis gagal, pilih cuaca manual lewat tombol.
- Menu bersifat **dummy** — edit `src/menu.js` untuk menggantinya. Setiap item punya skor per cuaca (`cuaca: { hujan: 3, ... }`).
- Logika rekomendasi di `src/recommend.js`: skor tertinggi, dengan usaha menyertakan minimal 1 minuman dan 1 makanan.

## Menjalankan lokal

```bash
python3 -m http.server 8000
```

Buka http://localhost:8000. Belum ada deployment apa pun.
