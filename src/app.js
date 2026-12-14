const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");
const $ = (s) => document.querySelector(s);
let cuacaAktif = null;

function tampilkan(kunci, info = "") {
  cuacaAktif = kunci;
  const w = WEATHERS[kunci];
  $("#cuaca-emoji").textContent = w.emoji;
  $("#cuaca-label").textContent = w.label;
  $("#cuaca-info").textContent = info;
  $("#cuaca-catatan").textContent = w.catatan;
  document.body.dataset.cuaca = kunci;
  document.querySelectorAll("#pilih-cuaca button").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.k === kunci));

  const kartu = rekomendasi(MENU, kunci);
  $("#rekomendasi").innerHTML = kartu.map((m, i) => `
    <article class="kartu">
      <span class="no">${i + 1}</span>
      <div class="emoji" aria-hidden="true">${m.emoji}</div>
      <h3>${m.nama}</h3>
      <p class="kat">${m.kategori}</p>
      <p>${m.deskripsi}</p>
      <p class="harga">${rupiah(m.harga)}</p>
    </article>`).join("");
}

function daftarMenu() {
  const grup = {};
  MENU.forEach((m) => (grup[m.kategori] ||= []).push(m));
  $("#semua-menu").innerHTML = Object.entries(grup).map(([k, items]) => `
    <section><h3>${k}</h3><ul>${items.map((m) =>
      `<li><span>${m.emoji} ${m.nama}</span><span>${rupiah(m.harga)}</span></li>`).join("")}</ul></section>`).join("");
}

async function muatCuaca() {
  $("#cuaca-label").textContent = "Memeriksa cuaca…";
  try {
    const c = await ambilCuaca();
    tampilkan(c.kunci, `${c.suhu}°C · ${c.lokasi}`);
  } catch (e) {
    tampilkan("berawan", "Cuaca otomatis tidak tersedia — pilih manual di bawah");
  }
}

$("#pilih-cuaca").innerHTML = Object.entries(WEATHERS).map(([k, w]) =>
  `<button type="button" data-k="${k}" aria-pressed="false">${w.emoji} ${w.label}</button>`).join("");
$("#pilih-cuaca").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) tampilkan(b.dataset.k, "Dipilih manual");
});
$("#muat-ulang").addEventListener("click", muatCuaca);

daftarMenu();
muatCuaca();
