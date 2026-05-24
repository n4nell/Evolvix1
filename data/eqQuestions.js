const eqQuestions = [
  {
    id: "eq1",
    title: "Conflict Response",
    category: "EQ",
    type: "situational",
    context: "Teman mengkritik proyek Anda dengan keras.",
    options: [
      { text: "Mendengarkan dengan tenang" },
      { text: "Membela diri secara agresif" }
    ]
  },
  {
    id: "eq2",
    title: "Empathy Scale",
    category: "EQ",
    type: "slider",
    context: "Seberapa dalam emosi orang lain mempengaruhi Anda?",
    minLabel: "Rendah",
    maxLabel: "Tinggi",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "eq3",
    title: "Emotion Association",
    category: "EQ",
    type: "association",
    context: "Kesedihan paling terasa seperti?",
    options: [
      { text: "Refleksi" },
      { text: "Kelemahan" }
    ]
  },
  {
    id: "eq4",
    title: "Pressure Handling",
    category: "EQ",
    type: "situational",
    context: "Tim menyalahkan Anda secara tidak adil.",
    options: [
      { text: "Tetap tenang dan menjelaskan" },
      { text: "Menyalahkan balik seketika" }
    ]
  },
  {
    id: "eq5",
    title: "Social Sensitivity",
    category: "EQ",
    type: "slider",
    context: "Seberapa cepat Anda menyadari ketidaknyamanan orang lain?",
    minLabel: "Lambat",
    maxLabel: "Seketika",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "eq6",
    title: "Empathy Link",
    category: "EQ",
    type: "association",
    context: "Kebaikan hati terasa seperti?",
    options: [
      { text: "Koneksi" },
      { text: "Kelemahan" }
    ]
  },
  {
    id: "eq7",
    title: "Listening Priority",
    category: "EQ",
    type: "ranking",
    context: "Urutkan tindakan mendengarkan yang efektif",
    options: [
      "Memahami",
      "Merespons",
      "Merefleksikan",
      "Memberi saran"
    ]
  },
  {
    id: "eq8",
    title: "Truth Dilemma",
    category: "EQ",
    type: "dilemma",
    context: "Kebenaran yang jujur atau kebohongan yang menenangkan?",
    options: [
      { text: "Kebenaran yang jujur" },
      { text: "Kebohongan yang menenangkan" }
    ]
  },
  {
    id: "eq9",
    title: "Criticism Reaction",
    category: "EQ",
    type: "situational",
    context: "Guru mengatakan hasil kerja Anda mengecewakan.",
    options: [
      { text: "Merefleksikan dan memperbaiki" },
      { text: "Merasa kalah" }
    ]
  },
  {
    id: "eq10",
    title: "Patience Scale",
    category: "EQ",
    type: "slider",
    context: "Seberapa sabar Anda dengan orang yang lambat belajar?",
    minLabel: "Rendah",
    maxLabel: "Tinggi",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "eq11",
    title: "Stress Meaning",
    category: "EQ",
    type: "association",
    context: "Stres terasa seperti?",
    options: [
      { text: "Tantangan pertumbuhan" },
      { text: "Tanda kegagalan" }
    ]
  },
  {
    id: "eq12",
    title: "Apology Ranking",
    category: "EQ",
    type: "ranking",
    context: "Urutkan prioritas permintaan maaf",
    options: [
      "Mengakui kesalahan",
      "Berempati",
      "Memperbaiki",
      "Melanjutkan hidup"
    ]
  },
  {
    id: "eq13",
    title: "Friendship Choice",
    category: "EQ",
    type: "dilemma",
    context: "Mendukung teman atau mengonfrontasi kesalahannya?",
    options: [
      { text: "Mendukung dengan lembut" },
      { text: "Mengonfrontasi secara langsung" }
    ]
  },
  {
    id: "eq14",
    title: "Emotional Trigger",
    category: "EQ",
    type: "situational",
    context: "Seseorang mengabaikan usaha Anda.",
    options: [
      { text: "Memahami alasan mereka" },
      { text: "Mengambil hati (tersinggung)" }
    ]
  },
  {
    id: "eq15",
    title: "Compassion Scale",
    category: "EQ",
    type: "slider",
    context: "Seberapa sering Anda membantu orang yang sedang berjuang?",
    minLabel: "Jarang",
    maxLabel: "Sering",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  },
  {
    id: "eq16",
    title: "Connection Symbol",
    category: "EQ",
    type: "association",
    context: "Persahabatan terasa seperti?",
    options: [
      { text: "Kepercayaan" },
      { text: "Kenyamanan sesaat" }
    ]
  },
  {
    id: "eq17",
    title: "Emotion Ranking",
    category: "EQ",
    type: "ranking",
    context: "Urutkan langkah kematangan emosional",
    options: [
      "Mengenali",
      "Menerima",
      "Memahami",
      "Mengelola"
    ]
  },
  {
    id: "eq18",
    title: "Forgiveness Dilemma",
    category: "EQ",
    type: "dilemma",
    context: "Memaafkan dengan cepat atau menuntut pertanggungjawaban?",
    options: [
      { text: "Memaafkan" },
      { text: "Menuntut pertanggungjawaban" }
    ]
  },
  {
    id: "eq19",
    title: "Unexpected Insult",
    category: "EQ",
    type: "situational",
    context: "Seseorang asing menghina Anda di depan umum.",
    options: [
      { text: "Mengabaikan dengan tenang" },
      { text: "Melawan balik" }
    ]
  },
  {
    id: "eq20",
    title: "Self Awareness",
    category: "EQ",
    type: "slider",
    context: "Seberapa sadar Anda terhadap emosi diri sendiri?",
    minLabel: "Tidak sadar",
    maxLabel: "Sangat sadar",
    options: [
      { threshold: "high" },
      { threshold: "low" }
    ]
  }
];

export default eqQuestions;