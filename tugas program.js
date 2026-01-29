//buat program menentukan prediksi nilai
let nilai = 95;
let predikat;

if (nilai >= 90) {
  predikat = "A";
} else if (nilai >= 80) {
  predikat = "B";
} else if (nilai >= 70) {
  predikat = "C";
} else if (nilai >= 60) {
  predikat = "D";
} else {
  predikat = "E";
}

console.log("Nilai:", nilai);
console.log("Predikat:", predikat);

//buat loop daftar siswa
let siswa = ["Aidan", "Galang", "Daffa", "Rijal"];

for (let nama of siswa) {
  console.log(nama);
}

//gunakan switch untuk menu aplikasi
let menu = 1;

switch (menu) {
  case 1:
    console.log("Menu 1: Lihat Data");
    break;
  case 2:
    console.log("Menu 2: Tambah Data");
    break;
  case 3:
    console.log("Menu 3: Edit Data");
    break;
  case 4:
    console.log("Menu 4: Hapus Data");
    break;
  default:
    console.log("Menu tidak tersedia");
}
