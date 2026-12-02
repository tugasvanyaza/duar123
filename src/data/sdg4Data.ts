export type TargetCategory = 'all' | 'learning' | 'inclusion' | 'capacity';

export interface Sdg4Target {
  code: string;
  title: string;
  category: Exclude<TargetCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  indonesianContext: string;
  studentProjectTitle: string;
  studentProjectSummary: string;
  actionSteps: string[];
  estimatedTimeline: string;
  keyMetric: string;
}

export interface QuizQuestion {
  id: number;
  targetRef: string;
  scenario: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SimulationParams {
  trainedTeachers: number;     // 30 - 100 (%)
  literacyAccess: number;      // 20 - 100 (%)
  inclusiveFacilities: number; // 10 - 100 (%)
  studentAid: number;          // 15 - 100 (%)
}

export interface SimulationPreset {
  id: string;
  label: string;
  description: string;
  params: SimulationParams;
}

export interface StudentPledge {
  id: string;
  studentName: string;
  schoolClass: string;
  targetCode: string;
  actionTitle: string;
  concreteStep: string;
  createdAt: string;
  completed: boolean;
}

export const HERO_STATS = [
  {
    value: '10 Target',
    label: 'Kerangka Global SDG 4',
    detail: 'Target 4.1 hingga 4.c hingga tahun 2030',
  },
  {
    value: '12 Tahun',
    label: 'Wajib Belajar Berkualitas',
    detail: 'Hak pendidikan dasar dan menengah yang merata',
  },
  {
    value: 'Kelas XI',
    label: 'Posisi Agen Perubahan',
    detail: 'Fase strategis membangun inovasi sebaya di sekolah',
  },
  {
    value: '2030',
    label: 'Batas Waktu Agenda PBB',
    detail: 'Akselerasi literasi, inklusi, dan keterampilan kerja',
  },
];

export const SIMULATION_PRESETS: SimulationPreset[] = [
  {
    id: 'baseline-3t',
    label: 'Kondisi Awal 3T',
    description: 'Menggambarkan sekolah dengan keterbatasan akses buku, fasilitas inklusi minim, dan dukungan transportasi terbatas.',
    params: {
      trainedTeachers: 48,
      literacyAccess: 32,
      inclusiveFacilities: 24,
      studentAid: 30,
    },
  },
  {
    id: 'literacy-push',
    label: 'Intervensi Literasi',
    description: 'Simulasi saat siswa kelas XI dan sekolah menggerakkan perpustakaan luring-daring serta klub tutor sebaya.',
    params: {
      trainedTeachers: 70,
      literacyAccess: 84,
      inclusiveFacilities: 46,
      studentAid: 55,
    },
  },
  {
    id: 'ideal-2030',
    label: 'Sekolah Ideal 2030',
    description: 'Kondisi ekosistem sekolah inklusif berstandar SDG 4 dengan guru terlatih dan akses setara untuk semua siswa.',
    params: {
      trainedTeachers: 94,
      literacyAccess: 92,
      inclusiveFacilities: 90,
      studentAid: 88,
    },
  },
];

export const SDG4_TARGETS: Sdg4Target[] = [
  {
    code: '4.1',
    title: 'Pendidikan Dasar & Menengah Berkualitas',
    category: 'learning',
    categoryLabel: 'Pembelajaran & Literasi',
    summary: 'Memastikan seluruh anak perempuan dan laki-laki menyelesaikan pendidikan dasar dan menengah yang bebas biaya, setara, serta menghasilkan capaian belajar relevan.',
    indonesianContext: 'Tantangan utama di Indonesia adalah menjaga konsistensi retensi siswa dari SMP ke SMA/SMK serta memperkecil kesenjangan mutu antarwilayah.',
    studentProjectTitle: 'Klub Tutor Sebaya Lintas Kelas',
    studentProjectSummary: 'Siswa kelas XI membentuk sesi belajar mingguan 45 menit untuk adik kelas X atau siswa SMP sekitar pada materi Matematika, Sains, dan Bahasa Inggris.',
    actionSteps: [
      'Petakan 3 mata pelajaran yang paling sering menyulitkan adik kelas melalui survei singkat.',
      'Susun modul ringkas 1 halaman berisi contoh soal visual dan latihan terarah.',
      'Jadwalkan sesi belajar berkelompok di perpustakaan sekolah setiap Rabu sore.',
    ],
    estimatedTimeline: '4 minggu persiapan · Berjalan 1 semester',
    keyMetric: 'Target: +25% pemahaman konsep dasar peserta didik',
  },
  {
    code: '4.2',
    title: 'Akses PAUD & Kesiapan Sekolah Dasar',
    category: 'learning',
    categoryLabel: 'Pembelajaran & Literasi',
    summary: 'Menjamin semua anak memiliki akses terhadap perkembangan dan pendidikan anak usia dini yang berkualitas agar siap memasuki jenjang sekolah dasar.',
    indonesianContext: 'Banyak PAUD di lingkungan kelurahan membutuhkan alat peraga belajar kreatif yang aman dan ramah anak.',
    studentProjectTitle: 'Peralatan Edukasi Daur Ulang untuk PAUD',
    studentProjectSummary: 'Proyek kolaborasi kelas XI merancang papan huruf taktil, kartu cerita bergambar, dan balok hitung dari bahan aman untuk PAUD mitra sekolah.',
    actionSteps: [
      'Kunjungi PAUD terdekat untuk menanyakan kebutuhan alat peraga motorik atau pra-membaca.',
      'Rancang purwarupa alat bantu belajar menggunakan karton tebal, kayu ringan, dan pewarna aman.',
      'Uji coba bersama guru PAUD lalu dokumentasikan cara pembuatannya agar dapat ditiru.',
    ],
    estimatedTimeline: '3 minggu produksi · 1 hari serah terima',
    keyMetric: 'Target: 15 set alat peraga interaktif untuk 1 PAUD mitra',
  },
  {
    code: '4.4',
    title: 'Keterampilan Teknis, Digital & Kewirausahaan',
    category: 'capacity',
    categoryLabel: 'Guru & Keterampilan',
    summary: 'Meningkatkan secara substansial jumlah remaja dan dewasa yang memiliki keterampilan relevan, termasuk keterampilan teknis dan kejuruan untuk pekerjaan layak.',
    indonesianContext: 'Siswa SMA/SMK memerlukan jembatan antara teori kelas dan keterampilan digital praktis seperti pengolahan data, desain informasi, dan literasi AI yang kritis.',
    studentProjectTitle: 'Klinik Keterampilan Digital & Portofolio Pelajar',
    studentProjectSummary: 'Lokakarya sebaya di lab komputer sekolah untuk melatih pembuatan presentasi data, pengelolaan spreadsheet, dan etika riset digital.',
    actionSteps: [
      'Buka kelas praktik 60 menit tentang penyusunan tabel data dan grafik yang akurat.',
      'Buat panduan ringkas cara memverifikasi sumber informasi ilmiah di internet.',
      'Bantu peserta menyusun satu proyek mini portofolio berbasis isu lokal.',
    ],
    estimatedTimeline: '2 minggu persiapan · 4 seri lokakarya',
    keyMetric: 'Target: 40 siswa menghasilkan 1 karya portofolio terverifikasi',
  },
  {
    code: '4.5',
    title: 'Kesetaraan Gender & Akses Bagi Kelompok Rentan',
    category: 'inclusion',
    categoryLabel: 'Inklusi & Fasilitas',
    summary: 'Menghilangkan disparitas gender dalam pendidikan dan menjamin akses setara bagi penyandang disabilitas, masyarakat adat, serta anak dalam situasi rentan.',
    indonesianContext: 'Hambatan belajar sering terjadi bukan karena kurangnya potensi siswa, melainkan kurangnya materi ajar yang ramah bagi siswa dengan kebutuhan beragam.',
    studentProjectTitle: 'Pustaka Audio & Catatan Visual Inklusif',
    studentProjectSummary: 'Siswa kelas XI merekam ringkasan materi pelajaran berdurasi 5 menit dan melengkapinya dengan transkrip kontras tinggi bagi teman netra atau gangguan konsentrasi.',
    actionSteps: [
      'Pilih 10 topik inti kurikulum kelas X dan XI untuk dirangkum dengan bahasa lisan yang jelas.',
      'Rekam audio di ruang tenang sekolah dan simpan dalam arsip terstruktur mudah unduh.',
      'Sertakan teks transkrip berhuruf besar dengan struktur subjudul yang konsisten.',
    ],
    estimatedTimeline: '5 minggu produksi berkelanjutan',
    keyMetric: 'Target: 20 modul audio-transkrip tersedia bebas akses',
  },
  {
    code: '4.6',
    title: 'Kecakapan Literasi & Numerasi Universal',
    category: 'learning',
    categoryLabel: 'Pembelajaran & Literasi',
    summary: 'Memastikan seluruh remaja dan sebagian besar orang dewasa, baik laki-laki maupun perempuan, mencapai tingkat kemahiran literasi dan numerasi yang fungsional.',
    indonesianContext: 'Kemampuan memahami bacaan panjang, membaca grafik berita, dan menghitung probabilitas sederhana masih menjadi tantangan pada asesmen nasional.',
    studentProjectTitle: 'Pojok Baca & Tantangan Numerasi Harian',
    studentProjectSummary: 'Papan interaktif di koridor sekolah dan web mini yang menyajikan 1 grafik fakta lokal per minggu disertai 2 pertanyaan analisis kritis.',
    actionSteps: [
      'Kurasi data publik resmi (misalnya BPS atau data lingkungan sekolah) menjadi grafik ringkas.',
      'Pasang tantangan baca-hitung mingguan di mading sekolah dan forum kelas.',
      'Diskusikan jawaban terbaik setiap Senin setelah upacara atau jam wali kelas.',
    ],
    estimatedTimeline: '1 minggu inisiasi · Rutin setiap minggu',
    keyMetric: 'Target: Partisipasi 60% siswa per angkatan dalam 2 bulan',
  },
  {
    code: '4.7',
    title: 'Pendidikan Kewarganegaraan & Keberlanjutan',
    category: 'capacity',
    categoryLabel: 'Guru & Keterampilan',
    summary: 'Memastikan seluruh peserta didik memperoleh pengetahuan dan keterampilan untuk mempromosikan pembangunan berkelanjutan, hak asasi manusia, dan budaya damai.',
    indonesianContext: 'Proyek Penguatan Profil Pelajar Pancasila (P5) memberi ruang langsung bagi siswa kelas XI menghubungkan pelajaran kelas dengan aksi sosial dan lingkungan nyata.',
    studentProjectTitle: 'Peta Masalah & Aksi Berkelanjutan Sekolah',
    studentProjectSummary: 'Tim riset siswa memetakan penggunaan energi, limbah kertas, dan ruang belajar sekolah lalu mempresentasikan rekomendasi berbasis data kepada kepala sekolah.',
    actionSteps: [
      'Lakukan audit ringan selama 5 hari terhadap penggunaan kertas dan listrik di 6 ruang kelas.',
      'Hitung potensi penghematan serta hubungkan dengan materi matematika dan geografi.',
      'Susun proposal ringkas 2 halaman dan ajukan dalam forum OSIS dan komite sekolah.',
    ],
    estimatedTimeline: '3 minggu audit dan presentasi',
    keyMetric: 'Target: 1 dokumen rekomendasi resmi diterima manajemen sekolah',
  },
  {
    code: '4.a',
    title: 'Fasilitas Pendidikan Aman, Inklusif & Ramah Anak',
    category: 'inclusion',
    categoryLabel: 'Inklusi & Fasilitas',
    summary: 'Membangun dan meningkatkan fasilitas pendidikan yang ramah anak, ramah disabilitas, dan peka gender, serta menyediakan lingkungan belajar yang aman dan tanpa kekerasan.',
    indonesianContext: 'Banyak bangunan sekolah lama belum memiliki jalur landai (ramp), penanda taktil, atau pencahayaan ruang baca yang memadai.',
    studentProjectTitle: 'Audit Aksesibilitas & Kampanye Sekolah Aman',
    studentProjectSummary: 'Siswa kelas XI melakukan pemetaan jalur akses kursi roda, pencahayaan kelas, dan kotak aspirasi anti-perundungan untuk diusulkan dalam musyawarah sekolah.',
    actionSteps: [
      'Gunakan daftar periksa sederhana untuk menilai akses pintu, tangga, toilet, dan pencahayaan.',
      'Dokumentasikan temuan prioritas beserta sketsa perbaikan berbiaya rendah.',
      'Kampanyekan protokol kelas bebas perundungan melalui poster informatif di setiap koridor.',
    ],
    estimatedTimeline: '2 minggu audit · 1 forum advokasi',
    keyMetric: 'Target: Peta aksesibilitas 100% gedung sekolah selesai',
  },
  {
    code: '4.c',
    title: 'Peningkatan Kapasitas & Dukungan Guru Berkualitas',
    category: 'capacity',
    categoryLabel: 'Guru & Keterampilan',
    summary: 'Meningkatkan secara signifikan pasokan guru yang berkualifikasi melalui kerja sama pelatihan dan dukungan ekosistem kerja yang memadai.',
    indonesianContext: 'Beban administrasi guru sering menyita waktu persiapan metode mengajar interaktif; siswa dapat berkontribusi menjadi mitra umpan balik pembelajaran.',
    studentProjectTitle: 'Forum Umpan Balik Metode Belajar Konstruktif',
    studentProjectSummary: 'Perwakilan siswa kelas XI menyusun survei refleksi gaya belajar yang sopan dan terstruktur untuk membantu guru menguji media ajar interaktif baru.',
    actionSteps: [
      'Diskusikan dengan wali kelas format umpan balik belajar yang objektif dan apresiatif.',
      'Kumpulkan preferensi media belajar teman sekelas (simulasi visual, studi kasus, diskusi).',
      'Bantu guru menyiapkan aset visual sederhana atau kuis digital untuk sesi pelajaran.',
    ],
    estimatedTimeline: '2 minggu per siklus tengah semester',
    keyMetric: 'Target: 5 kelas mengadopsi minimal 1 media ajar interaktif baru',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    targetRef: 'Target 4.1 · Pendidikan Menengah',
    scenario: 'Di sebuah sekolah menengah, angka kehadiran siswa cukup baik di kelas X, namun 18% siswa mulai tertinggal pada materi inti di kelas XI karena kesulitan memahami bacaan ilmiah dan kurangnya pendampingan belajar. Langkah inovasi siswa manakah yang paling tepat sasaran?',
    options: [
      'Membentuk klub tutor sebaya lintas kelas dengan modul ringkas berbasis contoh konkret setiap minggu',
      'Membuat lomba poster tahunan bertema pentingnya rajin belajar di sekolah',
      'Meminta siswa yang tertinggal membeli buku latihan tambahan yang mahal secara mandiri',
      'Menghapus seluruh tugas praktikum agar nilai rapor terlihat lebih tinggi',
    ],
    correctIndex: 0,
    explanation: 'Tutor sebaya dengan modul ringkas langsung menjawab hambatan pemahaman konsep sekaligus membangun kolaborasi belajar yang inklusif tanpa membebani biaya siswa.',
  },
  {
    id: 2,
    targetRef: 'Target 4.5 & 4.a · Inklusi & Aksesibilitas',
    scenario: 'Sekolah Anda menerima siswa baru pengguna kursi roda dan seorang siswa dengan gangguan penglihatan ringan. Sebagai tim inovasi kelas XI, prioritas rancangan solusi yang selaras dengan Target 4.5 dan 4.a adalah...',
    options: [
      'Menyarankan siswa tersebut belajar dari rumah saja agar tidak repot berpindah kelas',
      'Melakukan audit aksesibilitas ruang kelas serta menyiapkan ringkasan materi audio dan teks berhuruf jelas',
      'Mengecat ulang gerbang sekolah dengan warna cerah untuk menyambut tahun ajaran baru',
      'Hanya menyediakan materi dalam bentuk foto tulisan tangan di papan tulis',
    ],
    correctIndex: 1,
    explanation: 'Target 4.5 dan 4.a menekankan penghapusan hambatan fisik dan media belajar agar seluruh peserta didik mendapatkan lingkungan belajar yang aman, setara, dan aksesibel.',
  },
  {
    id: 3,
    targetRef: 'Target 4.6 · Literasi & Numerasi',
    scenario: 'Mengapa SDG 4 tidak hanya mengukur jumlah anak yang duduk di bangku sekolah, melainkan juga kecakapan literasi dan numerasi fungsional?',
    options: [
      'Karena sekolah hanya dinilai dari jumlah gedung baru yang dibangun setiap tahun',
      'Karena kehadiran fisik di kelas tidak otomatis menjamin siswa mampu membaca kritis dan memecahkan masalah sehari-hari',
      'Karena numerasi hanya dibutuhkan oleh siswa yang memilih jurusan teknik di perguruan tinggi',
      'Karena data kehadiran siswa lebih sulit dicatat dibanding nilai ujian akhir',
    ],
    correctIndex: 1,
    explanation: 'Inilah inti kualitas pendidikan pada SDG 4: akses sekolah harus dibarengi hasil belajar bermakna (literasi membaca, bernalar logis, dan numerasi) yang berguna sepanjang hayat.',
  },
  {
    id: 4,
    targetRef: 'Target 4.4 · Keterampilan Masa Depan',
    scenario: 'Program keterampilan digital apa yang paling berdampak bagi siswa kelas XI agar siap menghadapi dunia kerja atau studi lanjut tanpa memperlebar ketimpangan?',
    options: [
      'Mengajarkan hafalan definisi perangkat keras komputer dari buku terbitan lama',
      'Lokakarya praktik mengolah data, menyusun argumen berbasis bukti, dan etika digital dengan perangkat yang tersedia di sekolah',
      'Mewajibkan setiap siswa memiliki komputer spesifikasi tinggi pribadi di rumah',
      'Fokus hanya pada penggunaan media sosial untuk hiburan sepulang sekolah',
    ],
    correctIndex: 1,
    explanation: 'Target 4.4 mendorong keterampilan teknis dan vokasional yang relevan serta dapat diakses menggunakan sumber daya kolektif sekolah.',
  },
  {
    id: 5,
    targetRef: 'Target 4.7 · Pendidikan Berkelanjutan',
    scenario: 'Bagaimana cara terbaik mengintegrasikan Target 4.7 (Pendidikan untuk Pembangunan Berkelanjutan) dalam proyek siswa kelas XI?',
    options: [
      'Menghafal daftar 17 tujuan SDG secara berurutan untuk ujian lisan',
      'Mengaitkan pelajaran sains, matematika, dan IPS dengan proyek pemecahan masalah nyata di sekolah seperti audit energi atau pengurangan limbah',
      'Mengumpulkan kliping berita internasional tanpa diskusi tindak lanjut',
      'Menunggu kebijakan pemerintah pusat sebelum memulai kebiasaan ramah lingkungan di kelas',
    ],
    correctIndex: 1,
    explanation: 'Target 4.7 berfokus pada pengetahuan dan keterampilan nyata yang mendorong siswa menjadi warga global yang aktif membangun keberlanjutan di komunitasnya.',
  },
];
