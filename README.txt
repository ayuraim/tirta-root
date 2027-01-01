TIRTA-ROOT WEBSITE V2

Isi paket:
- index.html : struktur website dan konten edukasi
- style.css : desain responsif cream, hijau, dan biru
- script.js : interaksi topik, navigasi, reset model, dan tombol AR
- assets/tirta-root-logo.webp : logo tim
- assets/tirta-root-kendi-concept.glb : model 3D konseptual kendi

CARA UPLOAD KE GITHUB
1. Buka repository https://github.com/ayuraim/tirta-root
2. Unggah/ganti index.html, style.css, dan script.js di root repository.
3. Buat folder assets jika belum ada.
4. Unggah dua file di dalam folder assets: tirta-root-logo.webp dan tirta-root-kendi-concept.glb.
5. Commit changes. GitHub Pages akan memperbarui website secara otomatis.
6. Buka https://ayuraim.github.io/tirta-root/ dan lakukan hard refresh jika masih melihat versi lama.

CATATAN MODEL DAN AR
- Model GLB adalah visualisasi konseptual untuk eksplorasi edukasi, bukan hasil pemindaian produk final atau bukti porositas aktual.
- AR memakai elemen <model-viewer> dengan mode webxr, scene-viewer, dan quick-look. Dukungan tergantung perangkat, browser, dan layanan AR yang tersedia. Uji terutama pada ponsel Android yang mendukung ARCore dan Chrome. Pada perangkat yang tidak mendukung AR, kontrol 3D tetap tersedia.
- iPhone/iPad dapat memerlukan dukungan Quick Look dan konversi USDZ; kompatibilitas tidak dijamin pada semua perangkat.
- Model-viewer dimuat dari CDN sehingga koneksi internet diperlukan.

SEBELUM DIPRESENTASIKAN
- Ganti alamat email contoh di bagian Kontak dengan alamat resmi tim.
- Tambahkan video YouTube yang sudah dipilih oleh tim.
- Buat QR Code final yang mengarah ke URL website resmi.
- Tambahkan foto proses/hasil penelitian asli jika tersedia.
- Jangan menyebut komposisi P0-P3 sebagai hasil terbaik sebelum pengujian selesai.
- Jangan menyatakan penghematan air atau peningkatan pertumbuhan tanaman sebagai hasil tanpa data tervalidasi.
