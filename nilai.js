document.addEventListener("DOMContentLoaded", function () {

    // Penanda: Validasi rentang nilai ujian (0 - 100) saat formulir dikirim
    const formPendaftaran = document.getElementById("formPendaftaran");
    const inputNilai = document.getElementById("nilaiUjian");

    formPendaftaran.addEventListener("submit", function (event) {
        const nilai = Number(inputNilai.value);

        if (Number.isNaN(nilai) || nilai < 0 || nilai > 100) {
            alert("Nilai ujian harus berada di antara 0 sampai 100.");
            event.preventDefault();
            inputNilai.focus();
        }
    });
});