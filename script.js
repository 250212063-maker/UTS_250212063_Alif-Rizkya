// 1. Event Handling Form Login (Pusat Kendali)
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const user = document.getElementById('username').value;
    alert('Aksi Dipicu: Sukses Masuk Sebagai ' + user);
});

// 2. Event Handling Lapor Insiden
document.getElementById('incidentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const company = document.getElementById('companyName').value;
    alert('Aksi Dipicu: Insiden Perusahaan ' + company + ' Berhasil Didaftar!');
});

// 3. Kontrol Interaktif Tombol Lainnya
document.getElementById('btnLogout').addEventListener('click', function(e) {
    e.preventDefault();
    alert('Aksi Dipicu: Anda Telah Keluar Sesi.');
});

document.getElementById('btnAudit').addEventListener('click', function() {
    alert('Fitur Interaktif: Sistem Memulai Pemindaian / Audit Aset.');
});

document.getElementById('btnKonsultasi').addEventListener('click', function() {
    alert('Fitur Interaktif: Membuka Form Konsultasi.');
});