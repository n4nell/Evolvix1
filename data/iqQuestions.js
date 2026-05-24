const iqQuestions = [
  {
    id: "iq1",
    title: "Pattern Logic",
    category: "IQ",
    type: "case-study",
    context: "2, 4, 8, 16, ?",
    options: [
      { text: "32" },
      { text: "24" }
    ]
  },
  {
    id: "iq2",
    title: "System Failure Analysis",
    category: "IQ",
    type: "situational",
    context: "Aplikasi crash tepat sebelum tenggat waktu. Apa tindakan pertama Anda?",
    options: [
      { text: "Periksa log secara sistematis" },
      { text: "Melakukan perbaikan cepat acak" }
    ]
  },
  {
    id: "iq3",
    title: "Focus Scale",
    category: "IQ",
    type: "slider",
    context: "Seberapa sering gangguan mempengaruhi alur kerja Anda?",
    minLabel: "Tidak pernah",
    maxLabel: "Selalu",
    options: [
      { threshold: "low" },
      { threshold: "high" }
    ]
  },
  {
    id: "iq4",
    title: "Association Thinking",
    category: "IQ",
    type: "association",
    context: "Kode adalah untuk Aplikasi, sebagaimana Cetak Biru adalah untuk?",
    options: [
      { text: "Bangunan" },
      { text: "Pelukis" }
    ]
  },
  {
    id: "iq5",
    title: "Ranking Priorities",
    category: "IQ",
    type: "ranking",
    context: "Urutkan langkah-langkah penyelesaian bug",
    options: [
      "Memahami masalah",
      "Menganalisis log",
      "Menguji perbaikan",
      "Menyebarkan (Deploy)"
    ]
  },
  {
    id: "iq6",
    title: "Critical Dilemma",
    category: "IQ",
    type: "dilemma",
    context: "Kode yang bersih atau pengiriman cepat?",
    options: [
      { text: "Kode yang bersih" },
      { text: "Pengiriman cepat" }
    ]
  },
  {
    id: "iq7",
    title: "Sequence Solver",
    category: "IQ",
    type: "case-study",
    context: "5, 10, 20, 40, ?",
    options: [
      { text: "80" },
      { text: "60" }
    ]
  },
  {
    id: "iq8",
    title: "Deadline Optimization",
    category: "IQ",
    type: "situational",
    context: "Waktu terbatas untuk menyelesaikan proyek.",
    options: [
      { text: "Prioritaskan modul kritis" },
      { text: "Mengerjakan bagian secara acak" }
    ]
  },
  {
    id: "iq9",
    title: "Memory Recall",
    category: "IQ",
    type: "slider",
    context: "Seberapa sering Anda lupa detail tugas?",
    minLabel: "Tidak pernah",
    maxLabel: "Selalu",
    options: [
      { threshold: "low" },
      { threshold: "high" }
    ]
  },
  {
    id: "iq10",
    title: "Analogy Test",
    category: "IQ",
    type: "association",
    context: "Keyboard adalah untuk Input, sebagaimana Monitor adalah untuk?",
    options: [
      { text: "Output" },
      { text: "Sinyal" }
    ]
  },
  {
    id: "iq11",
    title: "Decision Ranking",
    category: "IQ",
    type: "ranking",
    context: "Urutkan prioritas startup",
    options: [
      "Riset pasar",
      "Prototipe",
      "Pengujian",
      "Peluncuran"
    ]
  },
  {
    id: "iq12",
    title: "Logic Tradeoff",
    category: "IQ",
    type: "dilemma",
    context: "Produk sempurna nanti atau produk yang layak sekarang?",
    options: [
      { text: "Sempurna nanti" },
      { text: "Layak sekarang" }
    ]
  },
  {
    id: "iq13",
    title: "Math Progression",
    category: "IQ",
    type: "case-study",
    context: "3, 6, 12, 24, ?",
    options: [
      { text: "48" },
      { text: "36" }
    ]
  },
  {
    id: "iq14",
    title: "Problem Isolation",
    category: "IQ",
    type: "situational",
    context: "API gagal secara tak terduga.",
    options: [
      { text: "Lacak endpoint secara sistematis" },
      { text: "Restart semuanya" }
    ]
  },
  {
    id: "iq15",
    title: "Concentration Scale",
    category: "IQ",
    type: "slider",
    context: "Berapa lama Anda bisa fokus secara mendalam?",
    minLabel: "Menit",
    maxLabel: "Jam",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "iq16",
    title: "Concept Link",
    category: "IQ",
    type: "association",
    context: "Algoritma adalah untuk Logika, sebagaimana Melukis adalah untuk?",
    options: [
      { text: "Kreativitas" },
      { text: "Kecepatan" }
    ]
  },
  {
    id: "iq17",
    title: "Priority Mapping",
    category: "IQ",
    type: "ranking",
    context: "Urutkan proses rilis perangkat lunak",
    options: [
      "Perencanaan",
      "Pengkodean",
      "Pengujian",
      "Penyebaran (Deploying)"
    ]
  },
  {
    id: "iq18",
    title: "Execution Choice",
    category: "IQ",
    type: "dilemma",
    context: "Berpikir lebih lama atau bertindak lebih cepat?",
    options: [
      { text: "Berpikir lebih lama" },
      { text: "Bertindak lebih cepat" }
    ]
  },
  {
    id: "iq19",
    title: "Pattern Puzzle",
    category: "IQ",
    type: "case-study",
    context: "1, 1, 2, 3, 5, ?",
    options: [
      { text: "8" },
      { text: "7" }
    ]
  },
  {
    id: "iq20",
    title: "Strategic Planning",
    category: "IQ",
    type: "situational",
    context: "Proyek besar dengan persyaratan yang tidak jelas.",
    options: [
      { text: "Klarifikasi tujuan terlebih dahulu" },
      { text: "Mulai coding segera" }
    ]
  }
];

export default iqQuestions;