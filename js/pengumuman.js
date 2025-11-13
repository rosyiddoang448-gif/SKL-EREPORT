// Data pengumuman
const announcements = [
  { title: "Ujian Tengah Semester", desc: "Ujian akan dilaksanakan pada 10-15 November 2025. Persiapkan diri sebaik mungkin." },
  { title: "Workshop Coding", desc: "Workshop akan diadakan pada 20 November 2025 di lab komputer. Semua siswa diharapkan hadir." },
  { title: "Pengumpulan Tugas", desc: "Tugas proyek e-report harus dikumpulkan paling lambat 25 November 2025." },
  { title: "Libur Sekolah", desc: "Libur nasional pada 17 November 2025. Tidak ada kegiatan belajar mengajar." },
  { title: "Kegiatan Ekstrakurikuler", desc: "Pendaftaran ekstrakurikuler dibuka mulai 1 November hingga 30 November 2025." },
  { title: "Pertemuan Orang Tua", desc: "Pertemuan orang tua siswa akan diadakan pada 5 Desember 2025 di aula sekolah." },
  { title: "Lomba Antar Kelas", desc: "Lomba kebersihan antar kelas akan dimulai pada 12 November 2025. Ayo jaga kebersihan kelas masing-masing!" }
];

// Target container
const container = document.getElementById("announcementContainer");

// Buat card pengumuman
announcements.forEach((item, index) => {
  const card = document.createElement("div");
  card.classList.add("announcement-card");
  card.innerHTML = `<h4>${item.title}</h4><p>${item.desc}</p>`;
  container.appendChild(card);

  // Animasi fade-in dengan delay
  setTimeout(() => {
    card.classList.add("show");
  }, index * 200);
});