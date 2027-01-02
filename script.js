const topicContent = {
  material: {
    tag: 'MATERIAL', title: 'Kulit buah kopi sebagai bahan tambahan',
    text: 'TIRTA-ROOT menggunakan limbah kulit buah kopi (coffee pulp/husk), bukan kulit tanduk kopi (parchment). Bahan dibersihkan, dikeringkan, dihaluskan, lalu dicampurkan dengan tanah liat. Dalam rancangan ini, biomassa berperan sebagai bahan pembentuk pori saat proses pembakaran terkendali.'
  },
  pores: {
    tag: 'STRUKTUR MATERIAL', title: 'Rancangan dinding berpori',
    text: 'Esai mengusulkan bahwa komponen lignoselulosa pada kulit buah kopi terurai secara termal selama pembakaran dan dapat meninggalkan rongga mikro. Keberadaan, ukuran, dan keterhubungan pori harus diperiksa melalui pengujian; visual model ini hanya ilustrasi konsep.'
  },
  water: {
    tag: 'MEKANISME AIR', title: 'Air bergerak melalui dinding kendi',
    text: 'Pada prinsip irigasi kendi, air dapat merembes melalui dinding berpori menuju tanah di sekitarnya mengikuti perbedaan potensial air. Laju rembesan dipengaruhi karakter material, kondisi tanah, tinggi air, dan faktor lingkungan.'
  },
  roots: {
    tag: 'ZONA PERAKARAN', title: 'Kelembapan di sekitar akar',
    text: 'Kendi dirancang untuk ditempatkan dekat zona perakaran agar air tersedia melalui rembesan bertahap. Jarak tanam, kedalaman, dan jumlah kendi perlu ditentukan berdasarkan jenis tanaman, kondisi tanah, dan hasil uji lapangan.'
  },
  formulation: {
    tag: 'RANCANGAN PENELITIAN', title: 'Empat formulasi awal',
    text: 'Rancangan berbasis massa kering: P0 = 100:0, P1 = 95:5, P2 = 90:10, dan P3 = 85:15 (tanah liat : kulit buah kopi). Ini adalah perlakuan awal untuk diuji, bukan penetapan komposisi terbaik.'
  }
};

document.querySelectorAll('.topic').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.topic').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const item = topicContent[button.dataset.topic];
    document.getElementById('detailTag').textContent = item.tag;
    document.getElementById('detailTitle').textContent = item.title;
    document.getElementById('detailText').textContent = item.text;
  });
});

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('#mainNav a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const model = document.getElementById('potModel');
const resetButton = document.getElementById('resetView');
const launchAR = document.getElementById('launchAR');
const modelStatus = document.getElementById('modelStatus');
resetButton.addEventListener('click', () => {
  model.cameraOrbit = '25deg 72deg 0.83m';
  model.fieldOfView = '30deg';
  model.autoRotate = true;
});
model.addEventListener('load', () => {
  modelStatus.textContent = 'Model 3D siap dijelajahi.';
});
model.addEventListener('error', () => {
  modelStatus.textContent = 'Model belum berhasil dimuat. Periksa koneksi internet dan file GLB.';
});
launchAR.addEventListener('click', async () => {
  if (!model.loaded) {
    modelStatus.textContent = 'Tunggu hingga model 3D selesai dimuat, lalu coba kembali.';
    model.scrollIntoView({behavior:'smooth', block:'center'});
    return;
  }
  if (typeof model.activateAR !== 'function') {
    document.getElementById('arHelp').textContent = 'Browser ini belum menyediakan fitur AR melalui model-viewer. Gunakan Chrome pada perangkat Android yang mendukung AR atau jelajahi model 3D di atas.';
    return;
  }
  if (!model.canActivateAR) {
    document.getElementById('arHelp').textContent = 'AR tidak tersedia di sini. Buka halaman ini di HP: Chrome (Android dengan Layanan Google Play untuk AR) atau Safari (iPhone), bukan dari dalam aplikasi WhatsApp atau Instagram.';
    return;
  }
  try {
    await model.activateAR();
  } catch (error) {
    document.getElementById('arHelp').textContent = 'AR tidak dapat dibuka pada perangkat ini. Pastikan izin kamera tersedia dan perangkat/browser mendukung AR. Model 3D tetap dapat diputar di halaman.';
  }
});
