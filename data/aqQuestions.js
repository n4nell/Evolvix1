const aqQuestions = [
  {
    id: "aq1",
    title: "Unexpected Change",
    category: "AQ",
    type: "situational",
    context: "Aturan proyek berubah dalam semalam.",
    options: [
      { text: "Beradaptasi dengan cepat" },
      { text: "Mengeluh terlebih dahulu" }
    ]
  },
  {
    id: "aq2",
    title: "Stress Scale",
    category: "AQ",
    type: "slider",
    context: "Seberapa baik Anda menangani ketidakpastian?",
    minLabel: "Buruk",
    maxLabel: "Sangat Baik",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "aq3",
    title: "Crisis Association",
    category: "AQ",
    type: "association",
    context: "Kegagalan terasa seperti?",
    options: [
      { text: "Sebuah pelajaran" },
      { text: "Sebuah akhir" }
    ]
  },
  {
    id: "aq4",
    title: "Deadline Pressure",
    category: "AQ",
    type: "situational",
    context: "Anda hanya memiliki sisa 2 jam untuk menyelesaikan pekerjaan.",
    options: [
      { text: "Fokus lebih keras" },
      { text: "Panik" }
    ]
  },
  {
    id: "aq5",
    title: "Adaptation Ranking",
    category: "AQ",
    type: "ranking",
    context: "Urutkan langkah adaptasi Anda",
    options: [
      "Memahami",
      "Menyesuaikan",
      "Mengeksekusi",
      "Meninjau"
    ]
  },
  {
    id: "aq6",
    title: "Change Dilemma",
    category: "AQ",
    type: "dilemma",
    context: "Metode lama berhasil, metode baru berisiko.",
    options: [
      { text: "Coba metode baru" },
      { text: "Tetap aman" }
    ]
  },
  {
    id: "aq7",
    title: "Recovery Speed",
    category: "AQ",
    type: "slider",
    context: "Seberapa cepat Anda pulih setelah mengalami kemunduran?",
    minLabel: "Lambat",
    maxLabel: "Cepat",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "aq8",
    title: "Obstacle Response",
    category: "AQ",
    type: "situational",
    context: "Rencana Anda tiba-tiba gagal.",
    options: [
      { text: "Cari alternatif" },
      { text: "Menyerah" }
    ]
  },
  {
    id: "aq9",
    title: "Pressure Meaning",
    category: "AQ",
    type: "association",
    context: "Tekanan adalah?",
    options: [
      { text: "Pertumbuhan" },
      { text: "Bahaya" }
    ]
  },
  {
    id: "aq10",
    title: "Learning Failure",
    category: "AQ",
    type: "case-study",
    context: "Gagal ujian. Langkah selanjutnya?",
    options: [
      { text: "Analisis kesalahan" },
      { text: "Menyalahkan pengajar" }
    ]
  },
  {
    id: "aq11",
    title: "Resilience Scale",
    category: "AQ",
    type: "slider",
    context: "Seberapa sering kegagalan memotivasi Anda?",
    minLabel: "Tidak pernah",
    maxLabel: "Selalu",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "aq12",
    title: "Unexpected Feedback",
    category: "AQ",
    type: "situational",
    context: "Umpan balik negatif datang secara tiba-tiba.",
    options: [
      { text: "Memperbaiki diri" },
      { text: "Mengabaikan" }
    ]
  },
  {
    id: "aq13",
    title: "Challenge Ranking",
    category: "AQ",
    type: "ranking",
    context: "Urutkan respons tantangan tersulit",
    options: [
      "Tetap tenang",
      "Analisis",
      "Bertindak",
      "Refleksi"
    ]
  },
  {
    id: "aq14",
    title: "Risk Decision",
    category: "AQ",
    type: "dilemma",
    context: "Hadiah besar, hasil tidak pasti.",
    options: [
      { text: "Ambil risiko" },
      { text: "Hindari risiko" }
    ]
  },
  {
    id: "aq15",
    title: "Flexibility Check",
    category: "AQ",
    type: "slider",
    context: "Seberapa mudah Anda beralih rencana?",
    minLabel: "Sulit",
    maxLabel: "Mudah",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "aq16",
    title: "Failure Symbol",
    category: "AQ",
    type: "association",
    context: "Kegagalan menyerupai?",
    options: [
      { text: "Jembatan" },
      { text: "Tembok" }
    ]
  },
  {
    id: "aq17",
    title: "Critical Pivot",
    category: "AQ",
    type: "case-study",
    context: "Tren pasar berubah tiba-tiba.",
    options: [
      { text: "Pivot strategi" },
      { text: "Menunggu secara pasif" }
    ]
  },
  {
    id: "aq18",
    title: "Mental Recovery",
    category: "AQ",
    type: "situational",
    context: "Burnout setelah kegagalan.",
    options: [
      { text: "Istirahat lalu mulai lagi" },
      { text: "Berhenti sepenuhnya" }
    ]
  },
  {
    id: "aq19",
    title: "Adjustment Speed",
    category: "AQ",
    type: "slider",
    context: "Seberapa cepat Anda beradaptasi secara sosial?",
    minLabel: "Lambat",
    maxLabel: "Cepat",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "aq20",
    title: "Breaking Point",
    category: "AQ",
    type: "dilemma",
    context: "Terlalu banyak tekanan. Apa sekarang?",
    options: [
      { text: "Terjang dengan cerdas" },
      { text: "Berhenti segera" }
    ]
  }
];

export default aqQuestions;