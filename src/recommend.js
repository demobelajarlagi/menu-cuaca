// Pilih 3 rekomendasi untuk suatu cuaca.
// Aturan: ambil skor tertinggi, tapi usahakan minimal 1 minuman dan 1 makanan/camilan
// supaya rekomendasinya bervariasi. Tie-break acak stabil per hari (seed tanggal).
window.rekomendasi = function (menu, cuacaKunci, jumlah = 3, seed = new Date().toDateString()) {
  const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const minuman = (m) => ["Kopi Panas", "Kopi Dingin", "Non-Kopi"].includes(m.kategori);

  const terurut = menu
    .map((m) => ({ ...m, skor: (m.cuaca && m.cuaca[cuacaKunci]) || 0, acak: hash(seed + m.id) }))
    .filter((m) => m.skor > 0)
    .sort((a, b) => b.skor - a.skor || a.acak - b.acak);

  const hasil = [];
  const ambil = (m) => m && !hasil.includes(m) && hasil.push(m);
  ambil(terurut.find(minuman));                 // 1 minuman terbaik
  ambil(terurut.find((m) => !minuman(m)));      // 1 makanan terbaik
  terurut.forEach((m) => hasil.length < jumlah && ambil(m)); // sisanya skor tertinggi
  return hasil.slice(0, jumlah).sort((a, b) => b.skor - a.skor);
};
