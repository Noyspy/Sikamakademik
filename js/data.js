/* ==========================================================================
   SIAM - Sistem Informasi Akademik Mahasiswa
   Data Dummy Simulasi (Bukan data dari sistem akademik asli Unindra)
   ========================================================================== */

// Kunci penyimpanan LocalStorage
const STORAGE_KEYS = {
  IS_LOGGED_IN: "siam_is_logged_in",
  ACTIVE_USER: "siam_active_user",
  KRS_LIST: "siam_krs_list",
  PAYMENTS: "siam_payments_list"
};

// Batas maksimal SKS yang dapat diambil per semester
const MAX_KRS_SKS = 24;

// Data Akun Demo untuk simulasi login
const DEMO_ACCOUNTS = [
  {
    npm: "202343500123",
    username: "mahasiswa",
    password: "mahasiswa123",
    namaLengkap: "Budi Santoso",
    programStudi: "Teknik Informatika",
    fakultas: "Teknik dan Ilmu Komputer",
    semester: 5,
    tahunAkademik: "2026/2027 Ganjil",
    email: "budi.santoso@contoh-kampus.ac.id",
    fotoProfil: ""
  }
];

// Katalog Mata Kuliah Tersedia (dipakai di KRS & Jadwal Kuliah)
const COURSE_CATALOG = [
  {
    kode: "TIF501",
    nama: "Sistem Operasi",
    sks: 3,
    semester: 5,
    dosen: "Agus Riyanto M.Kom.",
    hari: "Senin",
    jam: "12:00 - 14:30",
    ruang: "R.5.5-2"
  },
  {
    kode: "TIF502",
    nama: "Teori Bahasa Automata",
    sks: 3,
    semester: 5,
    dosen: "Ir. ALMUROZY MURSIDAN M.T.",
    hari: "Senin",
    jam: "14:30 - 17:00",
    ruang: "R.5.5-2"
  },
  {
    kode: "TIF503",
    nama: "Kecakapan Antar Personal (Interpersonal skill)",
    sks: 3,
    semester: 5,
    dosen: "EKO TRI ASMORO M.Kom.",
    hari: "Selasa",
    jam: "10:50 - 12:30",
    ruang: "R.5.5-2"
  },
  {
    kode: "TIF504",
    nama: "Statistika Lanjut",
    sks: 2,
    semester: 5,
    dosen: "Maimunah M.Pd.",
    hari: "Selasa",
    jam: "12:30 - 14:10",
    ruang: "R.5.5-2"
  },
  {
    kode: "TIF505",
    nama: "Ilmu Sosial dan Budaya Dasar",
    sks: 3,
    semester: 5,
    dosen: "Axl Antora Abimanyu M.Pd.",
    hari: "Rabu",
    jam: "07:00 - 09:30",
    ruang: "R.5.5-2"
  },
  {
    kode: "TIF506",
    nama: "Pemrograman Berorientasi Objek",
    sks: 3,
    semester: 5,
    dosen: "Dwi Yulistyanti M.Kom.",
    hari: "Rabu",
    jam: "09:30 - 12:00",
    ruang: "R.5.5-2"
  },
  {
    kode: "TIF507",
    nama: "Pemrograman Web Dasar",
    sks: 2,
    semester: 5,
    dosen: "Dona Katarina S.Kom., M.Pd.",
    hari: "Kamis",
    jam: "15:50 - 17:30",
    ruang: "R.5.5-4"
  },
  {
    kode: "TIF508",
    nama: "Kewirausahaan",
    sks: 2,
    semester: 5,
    dosen: "Dr. Fibria Anggraini Puji Lestari S.E., M.Si.",
    hari: "Kamis",
    jam: "14:10 - 15:50",
    ruang: "R.5.5-4"
  }
];

// Daftar kode MK default yang sudah terambil pada KRS awal
const DEFAULT_KRS_CODES = ["TIF501", "TIF502", "TIF503", "TIF504", "TIF505", "TIF506"];

// Data Kartu Hasil Studi (KHS) & Nilai Akademik Semester 1 - 4
const KHS_RECORDS = [
  // Semester 1
  { semester: 1, kode: "TIF101", nama: "Pancasila", sks: 2, tugas: 88, uts: 85, uas: 89, nilaiAngka: 87, nilaiHuruf: "A", bobot: 4.0 },
  { semester: 1, kode: "TIF102", nama: "Bahasa Indonesia", sks: 2, tugas: 86, uts: 83, uas: 87, nilaiAngka: 85, nilaiHuruf: "A", bobot: 4.0 },
  { semester: 1, kode: "TIF103", nama: "Kalkulus Dasar", sks: 2, tugas: 78, uts: 75, uas: 80, nilaiAngka: 78, nilaiHuruf: "B+", bobot: 3.3 },
  { semester: 1, kode: "TIF104", nama: "Agama", sks: 2, tugas: 90, uts: 87, uas: 91, nilaiAngka: 89, nilaiHuruf: "A", bobot: 4.0 },
  { semester: 1, kode: "TIF105", nama: "Bahasa Inggris", sks: 2, tugas: 85, uts: 82, uas: 86, nilaiAngka: 84, nilaiHuruf: "A-", bobot: 3.7 },
  { semester: 1, kode: "TIF106", nama: "Pengantar Teknologi Informasi", sks: 2, tugas: 87, uts: 84, uas: 88, nilaiAngka: 86, nilaiHuruf: "A", bobot: 4.0 },
  { semester: 1, kode: "TIF107", nama: "Algoritma 1", sks: 2, tugas: 84, uts: 80, uas: 85, nilaiAngka: 83, nilaiHuruf: "A-", bobot: 3.7 },
  { semester: 1, kode: "TIF108", nama: "Pemrograman 1", sks: 2, tugas: 89, uts: 85, uas: 88, nilaiAngka: 87, nilaiHuruf: "A", bobot: 4.0 },

  // Semester 2
  { semester: 2, kode: "TIF201", nama: "Komputer dan Masyarakat", sks: 2, tugas: 86, uts: 82, uas: 87, nilaiAngka: 85, nilaiHuruf: "A", bobot: 4.0 },
  { semester: 2, kode: "TIF202", nama: "Logika Matematika", sks: 2, tugas: 82, uts: 79, uas: 84, nilaiAngka: 82, nilaiHuruf: "A-", bobot: 3.7 },
  { semester: 2, kode: "TIF203", nama: "Bahasa Inggris Informatika", sks: 2, tugas: 85, uts: 83, uas: 86, nilaiAngka: 85, nilaiHuruf: "A", bobot: 4.0 },
  { semester: 2, kode: "TIF204", nama: "Kalkulus Lanjut", sks: 2, tugas: 78, uts: 75, uas: 79, nilaiAngka: 77, nilaiHuruf: "B+", bobot: 3.3 },
  { semester: 2, kode: "TIF205", nama: "Algoritma 2", sks: 3, tugas: 84, uts: 81, uas: 85, nilaiAngka: 83, nilaiHuruf: "A-", bobot: 3.7 },
  { semester: 2, kode: "TIF206", nama: "Pemrograman 2", sks: 3, tugas: 88, uts: 85, uas: 89, nilaiAngka: 87, nilaiHuruf: "A", bobot: 4.0 },
  { semester: 2, kode: "TIF207", nama: "Sistem Digital", sks: 3, tugas: 83, uts: 80, uas: 84, nilaiAngka: 82, nilaiHuruf: "A-", bobot: 3.7 },
  { semester: 2, kode: "TIF208", nama: "Kewarganegaraan", sks: 2, tugas: 87, uts: 84, uas: 88, nilaiAngka: 86, nilaiHuruf: "A", bobot: 4.0 },

  // Semester 3
  { semester: 3, kode: "TIF301", nama: "Sistem Informasi", sks: 3, tugas: 86, uts: 82, uas: 87, nilaiAngka: 85, nilaiHuruf: "A", bobot: 4.0 },
  { semester: 3, kode: "TIF302", nama: "Matematika Diskrit", sks: 3, tugas: 80, uts: 77, uas: 82, nilaiAngka: 80, nilaiHuruf: "A-", bobot: 3.7 },
  { semester: 3, kode: "TIF303", nama: "Jaringan Komputer", sks: 3, tugas: 84, uts: 81, uas: 85, nilaiAngka: 83, nilaiHuruf: "A-", bobot: 3.7 },
  { semester: 3, kode: "TIF304", nama: "Pemrograman 3", sks: 3, tugas: 89, uts: 85, uas: 90, nilaiAngka: 88, nilaiHuruf: "A", bobot: 4.0 },
  { semester: 3, kode: "TIF305", nama: "Statistika Dasar", sks: 3, tugas: 81, uts: 78, uas: 83, nilaiAngka: 81, nilaiHuruf: "A-", bobot: 3.7 },
  { semester: 3, kode: "TIF306", nama: "Struktur Data", sks: 2, tugas: 85, uts: 82, uas: 86, nilaiAngka: 84, nilaiHuruf: "A-", bobot: 3.7 },
  { semester: 3, kode: "TIF307", nama: "Praktikum Struktur Data", sks: 1, tugas: 90, uts: 86, uas: 88, nilaiAngka: 88, nilaiHuruf: "A", bobot: 4.0 },
  { semester: 3, kode: "TIF308", nama: "Fisika Gerak", sks: 2, tugas: 78, uts: 75, uas: 79, nilaiAngka: 77, nilaiHuruf: "B+", bobot: 3.3 },

  // Semester 4
  { semester: 4, kode: "TIF401", nama: "Arsitektur dan Organisasi Komputer", sks: 3, tugas: 85, uts: 82, uas: 86, nilaiAngka: 84, nilaiHuruf: "A-", bobot: 3.7 },
  { semester: 4, kode: "TIF402", nama: "Metode Numerik", sks: 3, tugas: 80, uts: 77, uas: 81, nilaiAngka: 79, nilaiHuruf: "B+", bobot: 3.3 },
  { semester: 4, kode: "TIF403", nama: "Aljabar Linier dan Matrik", sks: 3, tugas: 82, uts: 79, uas: 83, nilaiAngka: 81, nilaiHuruf: "A-", bobot: 3.7 },
  { semester: 4, kode: "TIF404", nama: "Manajemen Proyek", sks: 3, tugas: 88, uts: 85, uas: 89, nilaiAngka: 87, nilaiHuruf: "A", bobot: 4.0 },
  { semester: 4, kode: "TIF405", nama: "Fisika Listrik Magnet", sks: 2, tugas: 79, uts: 76, uas: 80, nilaiAngka: 78, nilaiHuruf: "B+", bobot: 3.3 },
  { semester: 4, kode: "TIF406", nama: "Sejarah Pendidikan dan PGRI", sks: 2, tugas: 87, uts: 84, uas: 88, nilaiAngka: 86, nilaiHuruf: "A", bobot: 4.0 },
  { semester: 4, kode: "TIF407", nama: "Sistem Basis Data", sks: 2, tugas: 86, uts: 83, uas: 87, nilaiAngka: 85, nilaiHuruf: "A", bobot: 4.0 },
  { semester: 4, kode: "TIF408", nama: "Praktikum Sistem Basis Data", sks: 1, tugas: 90, uts: 86, uas: 89, nilaiAngka: 88, nilaiHuruf: "A", bobot: 4.0 }
];

// Data Absensi Mahasiswa Semester Aktif
const ATTENDANCE_DATA = [
  { kode: "TIF501", nama: "Sistem Operasi", totalPertemuan: 12, hadir: 12, izin: 0, sakit: 0, alpha: 0 },
  { kode: "TIF502", nama: "Teori Bahasa Automata", totalPertemuan: 12, hadir: 11, izin: 1, sakit: 0, alpha: 0 },
  { kode: "TIF503", nama: "Kecakapan Antar Personal (Interpersonal skill)", totalPertemuan: 12, hadir: 11, izin: 0, sakit: 1, alpha: 0 },
  { kode: "TIF504", nama: "Statistika Lanjut", totalPertemuan: 12, hadir: 10, izin: 1, sakit: 1, alpha: 0 },
  { kode: "TIF505", nama: "Ilmu Sosial dan Budaya Dasar", totalPertemuan: 12, hadir: 12, izin: 0, sakit: 0, alpha: 0 },
  { kode: "TIF506", nama: "Pemrograman Berorientasi Objek", totalPertemuan: 12, hadir: 11, izin: 0, sakit: 0, alpha: 1 },
  { kode: "TIF507", nama: "Pemrograman Web Dasar", totalPertemuan: 12, hadir: 12, izin: 0, sakit: 0, alpha: 0 },
  { kode: "TIF508", nama: "Kewirausahaan", totalPertemuan: 12, hadir: 10, izin: 1, sakit: 0, alpha: 1 }
];

// Data Tagihan & Pembayaran Default
const DEFAULT_PAYMENTS = [
  {
    id: "INV-2026-001",
    periode: "2026/2027 Ganjil",
    keterangan: "Biaya Kuliah Pokok (Semester 5)",
    jatuhTempo: "20 Agustus 2026",
    nominal: 2150000,
    status: "Lunas",
    tanggalBayar: "15 Agustus 2026"
  },
  {
    id: "INV-2026-002",
    periode: "2026/2027 Ganjil",
    keterangan: "Biaya SKS & Praktikum Laboratorium",
    jatuhTempo: "10 September 2026",
    nominal: 850000,
    status: "Lunas",
    tanggalBayar: "05 September 2026"
  },
  {
    id: "INV-2026-003",
    periode: "2026/2027 Ganjil",
    keterangan: "Biaya Ujian Tengah Semester (UTS)",
    jatuhTempo: "25 Oktober 2026",
    nominal: 300000,
    status: "Lunas",
    tanggalBayar: "20 Oktober 2026"
  },
  {
    id: "INV-2026-004",
    periode: "2026/2027 Ganjil",
    keterangan: "Biaya Ujian Akhir Semester (UAS)",
    jatuhTempo: "20 Desember 2026",
    nominal: 350000,
    status: "Belum Lunas",
    tanggalBayar: "-"
  },
  {
    id: "INV-2026-005",
    periode: "2026/2027 Ganjil",
    keterangan: "Sertifikasi Kompetensi Jaringan",
    jatuhTempo: "28 Desember 2026",
    nominal: 250000,
    status: "Belum Lunas",
    tanggalBayar: "-"
  }
];

// Data Pengumuman Akademik
const ANNOUNCEMENTS_DATA = [
  {
    id: 1,
    kategori: "Akademik",
    tanggal: "05 Desember 2026",
    judul: "Jadwal Pengisian & Perubahan KRS Semester 2026/2027 Ganjil",
    ringkasan: "Masa perubahan KRS dibuka hingga 15 Desember 2026 melalui portal SIAM. Pastikan total SKS tidak melebihi 24 SKS.",
    isi: "Diberitahukan kepada seluruh mahasiswa aktif bahwa masa pengisian dan perubahan Kartu Rencana Studi (KRS) dibuka sampai tanggal 15 Desember 2026. Mahasiswa wajib berkonsultasi dengan Dosen Pembimbing Akademik sebelum melakukan finalisasi KRS. Batas maksimal pengambilan mata kuliah adalah 24 SKS."
  },
  {
    id: 2,
    kategori: "Ujian",
    tanggal: "02 Desember 2026",
    judul: "Syarat Kehadiran Minimal 75% untuk Mengikuti UAS",
    ringkasan: "Mahasiswa wajib memiliki persentase kehadiran minimal 75% pada setiap mata kuliah agar dapat mengikuti Ujian Akhir Semester.",
    isi: "Sesuai peraturan akademik yang berlaku, mahasiswa yang berhak mengikuti Ujian Akhir Semester (UAS) adalah mahasiswa dengan tingkat kehadiran minimal 75% dari total pertemuan perkuliahan dan telah melunasi administrasi UAS. Silakan periksa halaman Absensi secara berkala."
  },
  {
    id: 3,
    kategori: "Keuangan",
    tanggal: "28 November 2026",
    judul: "Batas Akhir Pembayaran Administrasi UAS Semester Ganjil",
    ringkasan: "Pembayaran tagihan UAS paling lambat dilakukan tanggal 20 Desember 2026 agar kartu ujian dapat diterbitkan.",
    isi: "Mahasiswa diimbau untuk menyelesaikan tagihan administrasi Ujian Akhir Semester (UAS) sebelum tanggal 20 Desember 2026. Status pembayaran dapat dipantau langsung pada menu Pembayaran di portal SIAM."
  },
  {
    id: 4,
    kategori: "Kemahasiswaan",
    tanggal: "20 November 2026",
    judul: "Pendaftaran Seminar Nasional Teknologi Informasi 2026",
    ringkasan: "Program Studi Teknik Informatika mengundang mahasiswa mengikuti Seminar Nasional AI & Cloud Computing.",
    isi: "Program Studi Teknik Informatika menyelenggarakan Seminar Nasional bertema 'Penerapan Kecerdasan Buatan dan Cloud Computing di Industri Modern' pada 18 Desember 2026 di Aula Utama. Peserta akan mendapatkan e-sertifikat resmi sebagai syarat SKPI."
  }
];