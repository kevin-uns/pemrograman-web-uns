function sambutUser(event) {
    // Mencegah halaman web melakukan refresh otomatis saat disubmit
    event.preventDefault();

    // Mengambil nilai dari form 'my Form' dan input yang bernama 'nama'
    var namaUser = document.forms["myForm"]["nama"].value;

    // Menampilkan pop up alert
    alert("Hallo " + namaUser + " selamat datang!");

    // Opsional: Mengosongkan form setelah disubmit
    document.forms["myForm"].reser();
}