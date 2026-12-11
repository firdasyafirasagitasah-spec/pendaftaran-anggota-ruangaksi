document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form");
  const list = document.getElementById("list");
  const count = document.getElementById("count");
  const toast = document.getElementById("toast");
  const STORAGE = "ruangaksi_pendaftar";
  let toastTimer;

  function readData() {
    try { return JSON.parse(localStorage.getItem(STORAGE)) || []; }
    catch { return []; }
  }
  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
  }
  function safe(text) {
    return String(text).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
  }
  function render() {
    const data = readData();
    count.textContent = data.length;
    if (!data.length) { list.textContent = "Belum ada pendaftaran pada perangkat ini."; return; }
    list.innerHTML = data.map(x => `<div class="entry"><span><b>${safe(x.nama)}</b><br>NIM: ${safe(x.nim)} · ${safe(x.prodi)}</span><button type="button" data-id="${safe(x.id)}">Hapus</button></div>`).join("");
  }
  function error(id, message) {
    document.getElementById(id).classList.toggle("invalid", !!message);
    document.getElementById(id + "Err").textContent = message || "";
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    const d = {
      nama: form.nama.value.trim(), nim: form.nim.value.trim(),
      email: form.email.value.trim(), prodi: form.prodi.value.trim(),
      alasan: form.alasan.value.trim()
    };
    ["nama","nim","email","prodi","alasan"].forEach(id => error(id, ""));
    let valid = true;
    ["nama","nim","prodi","alasan"].forEach(id => {
      if (!d[id]) { error(id, "Bagian ini wajib diisi."); valid = false; }
    });
    if (!d.email) { error("email", "Email wajib diisi."); valid = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) {
      error("email", "Format email belum sesuai, contoh nama@email.com."); valid = false;
    }
    if (!document.getElementById("setuju").checked) {
      document.getElementById("setujuErr").textContent = "Centang pernyataan sebelum mengirim.";
      valid = false;
    } else document.getElementById("setujuErr").textContent = "";
    if (!valid) { notify("Periksa kembali data pendaftaran."); return; }

    const data = readData();
    data.push({...d, id: String(Date.now())});
    localStorage.setItem(STORAGE, JSON.stringify(data));
    render();
    form.reset();
    ["nama","nim","email","prodi","alasan"].forEach(id => error(id, ""));
    notify("Pendaftaran berhasil disimpan. Terima kasih!");
  });

  list.addEventListener("click", event => {
    const button = event.target.closest("button[data-id]");
    if (!button) return;
    localStorage.setItem(STORAGE, JSON.stringify(readData().filter(x => x.id !== button.dataset.id)));
    render();
    notify("Data pendaftar dihapus.");
  });

  document.querySelectorAll("#form input, #form textarea").forEach(el => {
    el.addEventListener("input", () => {
      el.classList.remove("invalid");
      const err = document.getElementById(el.id + "Err");
      if (err) err.textContent = "";
    });
  });

  const menu = document.getElementById("nav");
  document.getElementById("menuBtn").addEventListener("click", () => menu.classList.toggle("open"));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
  render();
});
