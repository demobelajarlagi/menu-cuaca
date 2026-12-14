// Cuaca: ambil dari Open-Meteo (gratis, tanpa API key). Jika gagal, pengguna bisa pilih manual.
window.WEATHERS = {
  cerah:   { label: "Cerah",        emoji: "☀️", catatan: "Langit cerah — saatnya yang segar!" },
  panas:   { label: "Panas Terik",  emoji: "🥵", catatan: "Terik banget. Yang dingin-dingin paling pas." },
  berawan: { label: "Berawan",      emoji: "⛅", catatan: "Teduh dan adem — apa saja enak diminum." },
  hujan:   { label: "Hujan",        emoji: "🌧️", catatan: "Hujan turun — yang hangat dan gurih menunggu." },
  badai:   { label: "Hujan Petir",  emoji: "⛈️", catatan: "Badai di luar, hangat di dalam. Yuk mampir." },
  dingin:  { label: "Dingin/Berkabut", emoji: "🌫️", catatan: "Udara dingin — butuh yang menghangatkan." },
};

// Ubah kode cuaca WMO + suhu (°C) menjadi salah satu kunci WEATHERS.
window.klasifikasiCuaca = function (kode, suhu) {
  if ([95, 96, 99].includes(kode)) return "badai";
  if ((kode >= 51 && kode <= 67) || (kode >= 80 && kode <= 82)) return "hujan";
  if (kode === 45 || kode === 48 || suhu <= 22) return "dingin";
  if (suhu >= 32) return "panas";
  if (kode === 0 || kode === 1) return "cerah";
  return "berawan";
};

// Default lokasi: Jakarta, jika izin lokasi ditolak.
window.ambilCuaca = async function () {
  let lat = -6.2, lon = 106.8, lokasi = "Jakarta (default)";
  try {
    const pos = await new Promise((ok, err) =>
      navigator.geolocation
        ? navigator.geolocation.getCurrentPosition(ok, err, { timeout: 6000 })
        : err(new Error("no geolocation")));
    lat = pos.coords.latitude; lon = pos.coords.longitude; lokasi = "Lokasimu";
  } catch (_) { /* pakai default */ }

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,weather_code&timezone=auto`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Gagal mengambil cuaca");
  const { current } = await res.json();
  return {
    kunci: klasifikasiCuaca(current.weather_code, current.temperature_2m),
    suhu: Math.round(current.temperature_2m),
    lokasi,
  };
};
