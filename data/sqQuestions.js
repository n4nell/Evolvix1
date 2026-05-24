const sqQuestions = [
  {
    id: "sq1",
    title: "Purpose Reflection",
    category: "SQ",
    type: "situational",
    context: "Anda gagal meskipun sudah berusaha keras.",
    options: [
      { text: "Merefleksikan dan mencari makna" },
      { text: "Merasa hidup tidak adil" }
    ]
  },
  {
    id: "sq2",
    title: "Inner Peace Scale",
    category: "SQ",
    type: "slider",
    context: "Seberapa damai Anda saat sendirian?",
    minLabel: "Gelisah",
    maxLabel: "Damai",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "sq3",
    title: "Life Meaning",
    category: "SQ",
    type: "association",
    context: "Hidup paling terasa seperti?",
    options: [
      { text: "Sebuah perjalanan" },
      { text: "Sebuah beban" }
    ]
  },
  {
    id: "sq4",
    title: "Silent Reflection",
    category: "SQ",
    type: "situational",
    context: "Anda memiliki waktu luang sendirian.",
    options: [
      { text: "Merefleksikan secara mendalam" },
      { text: "Mengalihkan perhatian sendiri" }
    ]
  },
  {
    id: "sq5",
    title: "Purpose Ranking",
    category: "SQ",
    type: "ranking",
    context: "Urutkan apa yang paling penting dalam hidup",
    options: [
      "Tujuan (Purpose)",
      "Kedamaian",
      "Pertumbuhan",
      "Koneksi"
    ]
  },
  {
    id: "sq6",
    title: "Ethical Dilemma",
    category: "SQ",
    type: "dilemma",
    context: "Kesuksesan menuntut pengorbanan nilai-nilai diri.",
    options: [
      { text: "Pertahankan nilai-nilai" },
      { text: "Ambil kesuksesan" }
    ]
  },
  {
    id: "sq7",
    title: "Gratitude Scale",
    category: "SQ",
    type: "slider",
    context: "Seberapa sering Anda merasa bersyukur?",
    minLabel: "Jarang",
    maxLabel: "Selalu",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "sq8",
    title: "Loss Response",
    category: "SQ",
    type: "situational",
    context: "Anda kehilangan sesuatu yang berharga.",
    options: [
      { text: "Menerima dan belajar" },
      { text: "Tetap menyimpan kepahitan" }
    ]
  },
  {
    id: "sq9",
    title: "Spiritual Symbol",
    category: "SQ",
    type: "association",
    context: "Kedamaian terasa seperti?",
    options: [
      { text: "Air tenang" },
      { text: "Keheningan yang kosong" }
    ]
  },
  {
    id: "sq10",
    title: "Hardship Lesson",
    category: "SQ",
    type: "case-study",
    context: "Fase yang sulit muncul.",
    options: [
      { text: "Mencari makna" },
      { text: "Mengeluh tanpa henti" }
    ]
  },
  {
    id: "sq11",
    title: "Forgiveness Scale",
    category: "SQ",
    type: "slider",
    context: "Seberapa mudah Anda memaafkan?",
    minLabel: "Sulit",
    maxLabel: "Mudah",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "sq12",
    title: "Unexpected Kindness",
    category: "SQ",
    type: "situational",
    context: "Orang asing membantu Anda dengan sangat baik.",
    options: [
      { text: "Merasa terinspirasi" },
      { text: "Mengabaikannya" }
    ]
  },
  {
    id: "sq13",
    title: "Value Ranking",
    category: "SQ",
    type: "ranking",
    context: "Urutkan nilai-nilai tertinggi Anda",
    options: [
      "Integritas",
      "Kedamaian",
      "Pertumbuhan",
      "Welas asih (Compassion)"
    ]
  },
  {
    id: "sq14",
    title: "Truth Dilemma",
    category: "SQ",
    type: "dilemma",
    context: "Kebenaran menyakiti seseorang yang Anda sayangi.",
    options: [
      { text: "Katakan dengan lembut" },
      { text: "Sembunyikan kebenaran" }
    ]
  },
  {
    id: "sq15",
    title: "Mindfulness Scale",
    category: "SQ",
    type: "slider",
    context: "Seberapa hadir (mindful) Anda setiap hari?",
    minLabel: "Terdistraksi",
    maxLabel: "Hadir Sepenuhnya",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "sq16",
    title: "Purpose Symbol",
    category: "SQ",
    type: "association",
    context: "Tujuan (Purpose) itu seperti?",
    options: [
      { text: "Sebuah kompas" },
      { text: "Sebuah rantai" }
    ]
  },
  {
    id: "sq17",
    title: "Moral Conflict",
    category: "SQ",
    type: "case-study",
    context: "Melakukan hal yang benar membuat Anda kehilangan kesuksesan.",
    options: [
      { text: "Pilih yang benar" },
      { text: "Pilih kesuksesan" }
    ]
  },
  {
    id: "sq18",
    title: "Solitude Growth",
    category: "SQ",
    type: "situational",
    context: "Anda menghabiskan satu hari sendirian.",
    options: [
      { text: "Bertumbuh melalui refleksi" },
      { text: "Merasa kosong" }
    ]
  },
  {
    id: "sq19",
    title: "Acceptance Scale",
    category: "SQ",
    type: "slider",
    context: "Seberapa baik Anda menerima ketidakpastian?",
    minLabel: "Buruk",
    maxLabel: "Sepenuhnya",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "sq20",
    title: "Ultimate Meaning",
    category: "SQ",
    type: "dilemma",
    context: "Apakah Anda akan mengorbankan kenyamanan demi tujuan hidup?",
    options: [
      { text: "Ya" },
      { text: "Tidak" }
    ]
  }
];

export default sqQuestions;