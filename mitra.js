(function(){
  "use strict";

  /* ---------------- konfigurasi usaha ---------------- */
  var BISNIS = {
    nama: "Mitra Angkut",
    wa: "62882005835557"          // ganti dengan nomor WhatsApp asli, format 62...
  };

  /* ---------------- data layanan ---------------- */
  var LAYANAN = [
    { id:"kirim", nama:"Pengiriman Barang", base:15000, perKm:3000,
      desc:"Paket, dokumen, dan barang dagangan diantar ke alamat tujuan dengan pencatatan nomor pesanan.",
      detail:["Motor untuk paket kecil, pikap untuk muatan besar","Bukti serah terima ke penerima","Bisa dijemput di toko atau rumah"],
      icon:'<path d="M3 8l9-4 9 4-9 4z"/><path d="M3 8v8l9 4 9-4V8"/><path d="M12 12v8"/>' },
    { id:"penumpang", nama:"Transportasi Penumpang", base:10000, perKm:4000,
      desc:"Antar-jemput perorangan maupun rombongan kecil untuk keperluan harian dan perjalanan luar kota.",
      detail:["Antar ke terminal, stasiun, atau rumah sakit","Bisa dipesan untuk jadwal rutin","Kendaraan bersih dan sopir berpengalaman"],
      icon:'<circle cx="12" cy="7" r="3"/><path d="M5 21v-1a7 7 0 0 1 14 0v1"/>' },
    { id:"angkut", nama:"Angkut Barang", base:50000, perKm:6000,
      desc:"Pindahan rumah, angkut material, atau muatan besar menggunakan pikap dan truk.",
      detail:["Tenaga bantu naik-turun muatan","Pikap bak terbuka dan truk tersedia","Cocok untuk pindahan dan material bangunan"],
      icon:'<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>' },
    { id:"sembako", nama:"Sembako & Bahan Pokok", base:10000, perKm:2500,
      desc:"Beras, minyak, gula, dan kebutuhan pokok lain dibelanjakan dan diantar sampai ke dapur Anda.",
      detail:["Belanja titipan sesuai daftar","Harga barang dibayar terpisah dari ongkos antar","Bisa langganan mingguan"],
      icon:'<path d="M4 7h16l-1.5 12.5a2 2 0 0 1-2 1.5H7.5a2 2 0 0 1-2-1.5z"/><path d="M8.5 7V5.5a3.5 3.5 0 0 1 7 0V7"/>' },
    { id:"sayur", nama:"Sayur & Hasil Tani", base:10000, perKm:2500,
      desc:"Sayur segar dan hasil panen diambil dari kebun atau pasar, lalu diantar tanpa menunggu lama.",
      detail:["Pengiriman pagi agar tetap segar","Melayani pengiriman ke pedagang pasar","Muatan karung dan keranjang aman"],
      icon:'<path d="M12 21c-4 0-7-3-7-7 0-4 3-8 8-9 1 5-1 9-4 11"/><path d="M12 21c4 0 7-3 7-7"/>' },
    { id:"teknologi", nama:"Water Heater & Teknologi", base:40000, perKm:5000,
      desc:"Penjualan dan pengantaran water heater serta produk mesin dan teknologi, termasuk bantuan pemasangan.",
      detail:["Barang dikemas ulang agar aman di jalan","Bantuan bongkar dan pemasangan di lokasi","Konsultasi pemilihan unit sebelum membeli"],
      icon:'<rect x="7" y="2.5" width="10" height="13" rx="4"/><path d="M12 15.5v6"/><path d="M9 21.5h6"/><path d="M10 6.5h4"/>' }
  ];

  var MIN_HARGA = 20000;
  var rupiah = function(n){ return "Rp " + Math.round(n).toLocaleString("id-ID"); };
  var $  = function(s,c){ return (c||document).querySelector(s); };
  var $$ = function(s,c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };

  /* ---------------- render kartu layanan ---------------- */
  var grid = $("#svcGrid");
  LAYANAN.forEach(function(s){
    var el = document.createElement("article");
    el.className = "svc";
    el.innerHTML =
      '<div class="svc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+s.icon+'</svg></div>'+
      '<h3>'+s.nama+'</h3><p>'+s.desc+'</p>'+
      '<button class="svc-detail" type="button" aria-expanded="false">Lihat detail</button>'+
      '<div class="svc-more"><ul><li>'+s.detail.join('</li><li>')+'</li></ul></div>';
    var btn = $(".svc-detail", el), more = $(".svc-more", el);
    btn.addEventListener("click", function(){
      var open = more.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Tutup detail" : "Lihat detail";
    });
    grid.appendChild(el);
  });

  /* ---------------- isi dropdown layanan ---------------- */
  [ $("#jenis"), $("#o-layanan") ].forEach(function(sel){
    LAYANAN.forEach(function(s){
      var o = document.createElement("option");
      o.value = s.id; o.textContent = s.nama;
      sel.appendChild(o);
    });
  });

  /* ---------------- bintang testimoni ---------------- */
  var star = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.1 6.45L12 17.45 6.2 20.5l1.1-6.45-4.7-4.6 6.5-.95z"/></svg>';
  $$(".stars").forEach(function(s){ s.innerHTML = star.repeat(5); });

  /* ---------------- navbar mobile ---------------- */
  var toggle = $("#navToggle"), drawer = $("#navDrawer");
  toggle.addEventListener("click", function(){
    var open = drawer.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$("#navDrawer a").forEach(function(a){
    a.addEventListener("click", function(){
      drawer.classList.remove("open");
      toggle.setAttribute("aria-expanded","false");
    });
  });

  /* ---------------- validasi helper ---------------- */
  function setErr(id, bad){
    var f = $("#"+id);
    if (f) f.classList.toggle("invalid", !!bad);
    return !bad;
  }

  /* ---------------- estimasi harga ---------------- */
  var lastEstimate = null;

  $("#estForm").addEventListener("submit", function(e){
    e.preventDefault();
    var pickup  = $("#pickup").value.trim();
    var dropoff = $("#dropoff").value.trim();
    var jenis   = $("#jenis").value;
    var jarak   = parseFloat($("#jarak").value);
    var faktor  = parseFloat($("#berat").value);

    var ok = true;
    ok = setErr("f-pickup",  pickup.length < 3) && ok;
    ok = setErr("f-dropoff", dropoff.length < 3) && ok;
    ok = setErr("f-jenis",   !jenis) && ok;
    ok = setErr("f-jarak",   !(jarak >= 1 && jarak <= 500)) && ok;
    if (!ok) return;

    var svc   = LAYANAN.filter(function(s){ return s.id === jenis; })[0];
    var dasar = svc.base;
    var jalan = svc.perKm * jarak * faktor;
    var total = Math.max(MIN_HARGA, Math.round((dasar + jalan) / 500) * 500);
    var atas  = Math.round(total * 1.15 / 500) * 500;

    $("#rPrice").textContent   = rupiah(total) + " – " + rupiah(atas);
    $("#rRoute").textContent   = pickup + " → " + dropoff;
    $("#rDist").textContent    = "± " + jarak + " km";
    $("#rService").textContent = svc.nama;
    $("#rBreak").textContent   = "Tarif dasar " + rupiah(dasar) + " + " + rupiah(svc.perKm) + "/km";

    $("#estEmpty").style.display = "none";
    $("#estBody").classList.add("show");

    lastEstimate = { pickup:pickup, dropoff:dropoff, svc:svc, jarak:jarak, total:total, atas:atas };
    $("#estResult").scrollIntoView({ behavior:"smooth", block:"nearest" });
  });

  /* ---------------- tracking ---------------- */
  var TAHAP = ["Pesanan diterima","Dalam perjalanan","Sampai tujuan"];
  var PESANAN = {
    "MA-2401": { layanan:"Pengiriman Barang", tujuan:"Blora kota", tahap:0,
                 waktu:["Hari ini, 08.15","Menunggu penjemputan","Estimasi tiba hari ini"] },
    "MA-2402": { layanan:"Angkut Barang", tujuan:"Randublatung", tahap:1,
                 waktu:["Hari ini, 06.40","Hari ini, 09.05","Estimasi tiba 11.30"] },
    "MA-2403": { layanan:"Sayur & Hasil Tani", tujuan:"Pasar Cepu", tahap:2,
                 waktu:["Kemarin, 05.10","Kemarin, 05.45","Kemarin, 06.20 — diterima"] }
  };
  var tickSvg  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
  var dotSvg   = '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5"/></svg>';

  function tampilkanTracking(kode, data){
    $("#tNo").textContent      = kode;
    $("#tService").textContent = data.layanan;
    $("#tDest").textContent    = data.tujuan;

    var tl = $("#tTimeline");
    tl.innerHTML = "";
    TAHAP.forEach(function(nama, i){
      var done = i <= data.tahap;
      var d = document.createElement("div");
      d.className = "tl" + (done ? " done" : "");
      d.innerHTML = '<div class="tl-dot">'+(done ? tickSvg : dotSvg)+'</div><h4>'+nama+'</h4><span>'+data.waktu[i]+'</span>';
      tl.appendChild(d);
    });

    $("#trackError").classList.remove("show");
    $("#trackResult").classList.add("show");
  }

  function lacak(kode){
    kode = (kode || "").trim().toUpperCase();
    var err = $("#trackError");
    if (!kode){
      $("#trackResult").classList.remove("show");
      err.textContent = "Nomor pesanan belum diisi. Nomor pesanan ada di pesan konfirmasi WhatsApp Anda.";
      err.classList.add("show");
      return;
    }
    if (PESANAN[kode]){
      $("#trackNo").value = kode;
      tampilkanTracking(kode, PESANAN[kode]);
      return;
    }
    $("#trackResult").classList.remove("show");
    err.textContent = 'Nomor pesanan "' + kode + '" tidak ditemukan. Periksa kembali penulisannya, atau hubungi kami lewat WhatsApp untuk dibantu.';
    err.classList.add("show");
  }

  $("#trackForm").addEventListener("submit", function(e){
    e.preventDefault();
    lacak($("#trackNo").value);
  });
  $$("[data-sample]").forEach(function(b){
    b.addEventListener("click", function(){ lacak(b.getAttribute("data-sample")); });
  });

  /* ---------------- modal pesanan ---------------- */
  var modal = $("#orderModal"), form = $("#orderForm"), okBox = $("#orderOk");
  var lastFocus = null;

  function bukaModal(prefill){
    lastFocus = document.activeElement;
    form.style.display = "block";
    okBox.classList.remove("show");
    if (prefill){
      $("#o-layanan").value = prefill.svc.id;
      $("#o-jemput").value  = prefill.pickup;
      $("#o-tujuan").value  = prefill.dropoff;
      $("#o-catatan").value = "Estimasi dari website: " + rupiah(prefill.total) + " – " + rupiah(prefill.atas) +
                              " untuk jarak ± " + prefill.jarak + " km.";
    }
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    setTimeout(function(){ $("#o-nama").focus(); }, 30);
  }
  function tutupModal(){
    modal.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  $$("[data-order]").forEach(function(b){
    b.addEventListener("click", function(){
      drawer.classList.remove("open");
      bukaModal(null);
    });
  });
  $("#orderFromEst").addEventListener("click", function(){ bukaModal(lastEstimate); });
  $("#modalClose").addEventListener("click", tutupModal);
  $("#orderDone").addEventListener("click", tutupModal);
  modal.addEventListener("click", function(e){ if (e.target === modal) tutupModal(); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape" && modal.classList.contains("open")) tutupModal(); });

  function buatKode(){
    var n = Math.floor(1000 + Math.random() * 8999);
    return "MA-" + n;
  }

  form.addEventListener("submit", function(e){
    e.preventDefault();
    var nama    = $("#o-nama").value.trim();
    var hp      = $("#o-hp").value.replace(/\D/g,"");
    var layanan = $("#o-layanan").value;
    var jemput  = $("#o-jemput").value.trim();
    var tujuan  = $("#o-tujuan").value.trim();
    var catatan = $("#o-catatan").value.trim();

    var ok = true;
    ok = setErr("f-nama",     nama.length < 2) && ok;
    ok = setErr("f-hp",       hp.length < 9) && ok;
    ok = setErr("f-olayanan", !layanan) && ok;
    ok = setErr("f-ojemput",  jemput.length < 3) && ok;
    ok = setErr("f-otujuan",  tujuan.length < 3) && ok;
    if (!ok) return;

    var svc  = LAYANAN.filter(function(s){ return s.id === layanan; })[0];
    var kode = buatKode();

    // daftarkan pesanan baru supaya bisa langsung dilacak di bagian Tracking
    PESANAN[kode] = {
      layanan: svc.nama,
      tujuan: tujuan,
      tahap: 0,
      waktu: ["Baru saja","Menunggu konfirmasi petugas","Estimasi menyusul setelah konfirmasi"]
    };

    var pesan =
      "Halo " + BISNIS.nama + ", saya ingin memesan.\n\n" +
      "No. pesanan: " + kode + "\n" +
      "Nama: " + nama + "\n" +
      "WhatsApp: " + hp + "\n" +
      "Layanan: " + svc.nama + "\n" +
      "Penjemputan: " + jemput + "\n" +
      "Tujuan: " + tujuan +
      (catatan ? "\nCatatan: " + catatan : "");

    $("#orderCode").textContent = kode;
    $("#orderWa").href = "https://wa.me/" + BISNIS.wa + "?text=" + encodeURIComponent(pesan);
    form.style.display = "none";
    okBox.classList.add("show");
    form.reset();
  });

  /* ---------------- tombol hubungi kami ---------------- */
  $("#waLink").href = "https://wa.me/" + BISNIS.wa +
    "?text=" + encodeURIComponent("Halo " + BISNIS.nama + ", saya ingin bertanya tentang layanan Anda.");

  /* ---------------- navigasi antar halaman ---------------- */
  var JUDUL = {
    "beranda":"Beranda","layanan":"Layanan","cara-kerja":"Cara Kerja",
    "cek-harga":"Cek Harga","tracking":"Tracking","tentang":"Tentang Kami"
  };
  function tampilHalaman(){
    var h = location.hash.replace("#","");
    if (!JUDUL[h]) h = "beranda";
    $$("[data-page]").forEach(function(el){
      el.hidden = el.getAttribute("data-page") !== h;
    });
    $$(".nav-links a, .nav-drawer a").forEach(function(a){
      a.classList.toggle("active", a.getAttribute("href") === "#" + h);
    });
    document.title = (h === "beranda" ? "" : JUDUL[h] + " — ") + "Mitra Angkut — Transportasi & Pengiriman Barang";
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", tampilHalaman);
  tampilHalaman();

  /* ---------------- tahun berjalan ---------------- */
  $("#year").textContent = new Date().getFullYear();
})();