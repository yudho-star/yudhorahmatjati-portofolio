import { MEDIA_CONFIG } from './media';

export type Language = 'id' | 'en';
export type SkillLevel = 1 | 2 | 3;

export interface SkillItem {
  name: string;
  level: SkillLevel;
  levelLabel: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  duration: string;
  role: string;
  tools: string[];
  objective: string;
  tasks: string[];
  result: string;
  photo: string;
  photoLabel: string;
  photoCaption: string;
  photoAlt: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  certificateSrc: string;
  certificateLabel: string;
  certificateAlt: string;
}

export interface OrganizationItem {
  name: string;
  role: string;
  period: string;
}

export interface CommitteeItem {
  event: string;
  date: string;
  role: string;
}

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
  logo: string;
  logoAlt: string;
}

export interface PortfolioContent {
  nav: {
    about: string;
    skills: string;
    projects: string;
    experience: string;
    education: string;
    contact: string;
  };
  hero: {
    kicker: string;
    greeting: string;
    namePrefix: string;
    nameAccent: string;
    nameSuffix: string;
    roleLeft: string;
    roleRight: string;
    welcomeParagraph: string;
    motto: string;
    infoItems: Array<{ label: string; value: string }>;
    ctaProjects: string;
    ctaPdf: string;
    scrollAriaLabel: string;
    profileSlotLabel: string;
    profileAlt: string;
    profileAnimeAlt: string;
    portraitToggleAriaLabel: string;
    portraitRealLabel: string;
    portraitAnimeLabel: string;
  };
  about: {
    number: string;
    kicker: string;
    title: string;
    accentWord: string;
    paragraph: string;
    keywordsLabel: string;
    keywords: string[];
  };
  skills: {
    number: string;
    kicker: string;
    title: string;
    accentWord: string;
    subtitle: string;
    hardTitle: string;
    softTitle: string;
    toolsTitle: string;
    allLevelsLabel: string;
    levelLegend: Array<{ level: SkillLevel; label: string }>;
    hardSkills: SkillItem[];
    tools: Array<{
      id: 'fiber' | 'network' | 'software';
      category: string;
      items: string[];
    }>;
    softSkills: SkillItem[];
  };
  projects: {
    number: string;
    kicker: string;
    title: string;
    accentWord: string;
    subtitle: string;
    openDetailLabel: string;
    labels: {
      duration: string;
      role: string;
      tools: string;
      objective: string;
      myWork: string;
      result: string;
      evidence: string;
      closeLabel: string;
      prevLabel: string;
      nextLabel: string;
    };
    items: ProjectItem[];
  };
  experience: {
    number: string;
    kicker: string;
    title: string;
    accentWord: string;
    pkl: {
      sectionTitle: string;
      company: string;
      branch: string;
      period: string;
      summary: string;
      meta: Array<{ label: string; value: string }>;
      tasksTitle: string;
      tasks: string[];
      focusTitle: string;
      focusTags: string[];
    };
    achievement: {
      sectionTitle: string;
      viewCertificateLabel: string;
      certificateModalTitle: string;
      closeLabel: string;
      prevLabel: string;
      nextLabel: string;
      items: AchievementItem[];
    };
    organizations: {
      sectionTitle: string;
      colOrg: string;
      colRole: string;
      colPeriod: string;
      items: OrganizationItem[];
    };
    committees: {
      sectionTitle: string;
      colEvent: string;
      colDate: string;
      colRole: string;
      items: CommitteeItem[];
    };
  };
  education: {
    number: string;
    kicker: string;
    title: string;
    accentWord: string;
    items: EducationItem[];
  };
  contact: {
    number: string;
    kicker: string;
    title: string;
    accentWord: string;
    subtitle: string;
    emailLabel: string;
    email: string;
    sendEmail: string;
    copyEmail: string;
    copiedEmail: string;
    downloadCv: string;
    linkedinLabel: string;
    githubLabel: string;
    whatsappLabel: string;
    instagramLabel: string;
    newTabHint: string;
    socialPlaceholderHint: string;
  };
  footer: {
    copyright: string;
    backToTop: string;
  };
}

export const PORTFOLIO_CONTENT: Record<Language, PortfolioContent> = {
  id: {
    nav: {
      about: 'Tentang',
      skills: 'Keahlian',
      projects: 'Proyek',
      experience: 'Pengalaman',
      education: 'Pendidikan',
      contact: 'Kontak',
    },
    hero: {
      kicker: 'Portofolio Digital',
      greeting: 'Halo! Saya',
      namePrefix: 'Yudho',
      nameAccent: 'Rahmat',
      nameSuffix: 'Jati',
      roleLeft: 'Calon Mahasiswa Teknik Komputer',
      roleRight: 'Pegiat Jaringan Komputer',
      welcomeParagraph:
        'Siswa Teknik Jaringan Komputer dan Telekomunikasi SMK Negeri 2 Kudus yang mendalami infrastruktur jaringan, fiber optik, dan sistem komputer melalui praktik lapangan, proyek jaringan, serta kepemimpinan organisasi.',
      motto:
        'Terus Belajar, Terus Berkembang, dan Siap Menciptakan Masa Depan melalui Teknologi.',
      infoItems: [
        { label: 'Kelas', value: 'XII TKJ 3' },
        { label: 'Sekolah', value: 'SMK Negeri 2 Kudus' },
        { label: 'Domisili', value: 'Kudus, Jawa Tengah' },
        { label: 'Target Utama', value: 'Kuliah Teknik Komputer' },
      ],
      ctaProjects: 'Lihat Proyek',
      ctaPdf: 'Unduh CV',
      scrollAriaLabel: 'Gulir ke bagian Tentang saya',
      profileSlotLabel: 'Foto Profil',
      profileAlt: 'Foto profil formal realistis Yudho Rahmat Jati',
      profileAnimeAlt: 'Ilustrasi potret bergaya anime Yudho Rahmat Jati',
      portraitToggleAriaLabel: 'Tukar tampilan foto profil antara versi Real dan Anime',
      portraitRealLabel: 'Real',
      portraitAnimeLabel: 'Anime',
    },
    about: {
      number: '01',
      kicker: 'Profil Singkat',
      title: 'Tentang saya',
      accentWord: 'saya',
      paragraph:
        'Saya siswa Teknik Jaringan Komputer dan Telekomunikasi SMK Negeri 2 Kudus yang memiliki minat pada teknologi, khususnya komputer dan jaringan. Saya senang mempelajari hal baru, mengembangkan keterampilan, dan mendapatkan pengalaman melalui praktik maupun organisasi. Dengan sikap disiplin dan tanggung jawab, saya terus berusaha berkembang serta mempersiapkan diri untuk melangkah ke jenjang pendidikan yang lebih tinggi di bidang Teknik Komputer.',
      keywordsLabel: 'Karakter Utama',
      keywords: ['Bertanggung jawab', 'Disiplin', 'Cepat belajar'],
    },
    skills: {
      number: '02',
      kicker: 'Kompetensi Teknis & Pribadi',
      title: 'Peta keahlian',
      accentWord: 'keahlian',
      subtitle:
        'Ringkasan kemampuan teknis jaringan, perangkat kerja lapangan dan desain, serta karakter kerja sama tim.',
      hardTitle: 'Hard Skill',
      softTitle: 'Soft Skill',
      toolsTitle: 'Tools & Perangkat',
      allLevelsLabel: 'Semua',
      levelLegend: [
        { level: 3, label: 'Mahir' },
        { level: 2, label: 'Menengah' },
        { level: 1, label: 'Dasar' },
      ],
      hardSkills: [
        { name: 'Fiber Optic', level: 3, levelLabel: 'Mahir' },
        { name: 'Network Setup', level: 3, levelLabel: 'Mahir' },
        { name: 'Networking', level: 2, levelLabel: 'Menengah' },
        { name: 'Troubleshooting', level: 2, levelLabel: 'Menengah' },
        { name: 'MikroTik', level: 2, levelLabel: 'Menengah' },
        { name: 'Wi-Fi Configuration', level: 2, levelLabel: 'Menengah' },
        { name: 'Debian Linux', level: 2, levelLabel: 'Menengah' },
        { name: 'IoT', level: 2, levelLabel: 'Menengah' },
        { name: 'OS Installation', level: 2, levelLabel: 'Menengah' },
        { name: 'Microsoft Office', level: 2, levelLabel: 'Menengah' },
        { name: 'Graphic Design', level: 2, levelLabel: 'Menengah' },
        { name: 'Hardware Maintenance', level: 1, levelLabel: 'Dasar' },
        { name: 'CCTV Installation', level: 1, levelLabel: 'Dasar' },
        { name: 'Web Development', level: 1, levelLabel: 'Dasar' },
      ],
      tools: [
        {
          id: 'fiber',
          category: 'Fiber Optics',
          items: [
            'Fusion splicer',
            'Cleaver',
            'Optical power meter',
            'OTDR',
            'VFL',
            'Cable pulling tool',
          ],
        },
        {
          id: 'network',
          category: 'Networking',
          items: ['Router/ONT', 'LAN cable', 'Crimping tool', 'LAN tester', 'MikroTik'],
        },
        {
          id: 'software',
          category: 'Software',
          items: ['Microsoft Office', 'Canva', 'Adobe Photoshop', 'CorelDRAW'],
        },
      ],
      softSkills: [
        { name: 'Disiplin dan Tanggung Jawab', level: 3, levelLabel: 'Mahir' },
        { name: 'Kepemimpinan', level: 3, levelLabel: 'Mahir' },
        { name: 'Manajemen Organisasi', level: 3, levelLabel: 'Mahir' },
        { name: 'Kreativitas dan Inovasi', level: 3, levelLabel: 'Mahir' },
        { name: 'Komunikasi dan Kerja Sama Tim', level: 2, levelLabel: 'Menengah' },
        { name: 'Pengambilan Keputusan', level: 2, levelLabel: 'Menengah' },
      ],
    },
    projects: {
      number: '03',
      kicker: 'Pekerjaan Lapangan',
      title: 'Proyek unggulan',
      accentWord: 'unggulan',
      subtitle:
        'Pilih salah satu proyek untuk melihat tujuan, rincian pekerjaan, hasil, perangkat yang digunakan, serta foto dokumentasi.',
      openDetailLabel: 'Lihat detail proyek',
      labels: {
        duration: 'Durasi',
        role: 'Peran',
        tools: 'Tools',
        objective: 'Tujuan',
        myWork: 'Pekerjaan Saya',
        result: 'Hasil',
        evidence: 'Foto Bukti',
        closeLabel: 'Tutup detail proyek',
        prevLabel: 'Sebelumnya',
        nextLabel: 'Berikutnya',
      },
      items: [
        {
          id: 'proyek-1',
          number: 'Proyek 01',
          title: 'Pembangunan Jalur Distribusi Fiber Optik ±2 KM',
          duration: '±2 hari',
          role: 'Anggota tim (6 orang)',
          tools: ['fusion splicer', 'cleaver', 'optical power meter', 'alat tarik kabel'],
          objective:
            'Membangun jalur distribusi jaringan baru yang menghubungkan server ke lokasi tujuan.',
          tasks: [
            'Membantu persiapan jalur distribusi kabel',
            'Berpartisipasi dalam penarikan kabel fiber optik',
            'Membantu pengerjaan jalur dari server menuju lokasi baru',
          ],
          result:
            'Jalur distribusi fiber optik sepanjang ±2 km terpasang dan menghubungkan server ke lokasi tujuan.',
          photo: MEDIA_CONFIG.projects.project1,
          photoLabel: 'Foto Proyek 1',
          photoCaption: 'Penarikan kabel.',
          photoAlt: 'Foto Proyek 1: Penarikan kabel distribusi fiber optik ±2 km',
        },
        {
          id: 'proyek-2',
          number: 'Proyek 02',
          title: 'Instalasi dan Konfigurasi Wi-Fi Pelanggan',
          duration: '±2–3 jam per pelanggan',
          role: 'Anggota tim (4 orang)',
          tools: ['router/ONT', 'kabel LAN', 'crimping tool', 'LAN tester'],
          objective: 'Menyediakan koneksi internet melalui jaringan Wi-Fi untuk pelanggan.',
          tasks: [
            'Membantu persiapan perangkat jaringan',
            'Berpartisipasi dalam instalasi perangkat Wi-Fi',
            'Membantu konfigurasi dan pemeriksaan koneksi',
          ],
          result:
            'Jaringan Wi-Fi pelanggan terpasang dan koneksi internet berjalan baik setelah diuji.',
          photo: MEDIA_CONFIG.projects.project2,
          photoLabel: 'Foto Proyek 2',
          photoCaption: 'Penyambungan kabel fiber optik.',
          photoAlt: 'Foto Proyek 2: Penyambungan kabel fiber optik instalasi Wi-Fi pelanggan',
        },
        {
          id: 'proyek-3',
          number: 'Proyek 03',
          title: 'Identifikasi dan Penanganan Gangguan Fiber Optik',
          duration: '±1 hari per kasus',
          role: 'Anggota tim (4 orang)',
          tools: ['OTDR', 'optical power meter', 'VFL', 'fusion splicer'],
          objective:
            'Mengidentifikasi penyebab gangguan dan membantu memulihkan koneksi fiber optik.',
          tasks: [
            'Membantu pemeriksaan kondisi jaringan fiber optik',
            'Membantu mengidentifikasi sumber gangguan',
            'Berpartisipasi dalam penanganan sesuai arahan teknisi',
          ],
          result:
            'Sumber gangguan berhasil diidentifikasi dan ditangani bersama teknisi hingga koneksi pelanggan pulih.',
          photo: MEDIA_CONFIG.projects.project3,
          photoLabel: 'Foto Proyek 3',
          photoCaption: 'Mengidentifikasi gangguan.',
          photoAlt: 'Foto Proyek 3: Mengidentifikasi gangguan jaringan fiber optik',
        },
      ],
    },
    experience: {
      number: '04',
      kicker: 'Rekam Jejak',
      title: 'Pengalaman & prestasi',
      accentWord: 'prestasi',
      pkl: {
        sectionTitle: 'Praktik Kerja Lapangan (PKL)',
        company: 'Loka Net Jaya (LOKA.NET)',
        branch: 'Cabang Gebog, Kudus',
        period: '11 Mei – 11 September 2026',
        summary:
          'Praktik kerja industri bidang layanan internet (ISP) dan infrastruktur jaringan bersama tim teknisi lapangan — berfokus pada instalasi, pemeliharaan jaringan, serta penanganan gangguan pelanggan.',
        meta: [
          { label: 'Bidang', value: 'ISP & Infrastruktur Jaringan' },
          { label: 'Lokasi', value: 'Gebog, Kudus' },
          { label: 'Durasi', value: '4 Bulan' },
        ],
        tasksTitle: 'Tugas & Pengalaman Lapangan',
        tasks: [
          'Membantu pelayanan teknis dan pemeriksaan jaringan pelanggan.',
          'Terlibat dalam instalasi serta pemeliharaan infrastruktur jaringan.',
          'Membantu penanganan gangguan dan permasalahan koneksi internet.',
          'Berpartisipasi dalam pengerjaan proyek jaringan bersama teknisi.',
          'Mempelajari prosedur kerja dan penerapan teknologi jaringan secara langsung.',
        ],
        focusTitle: 'Area Kompetensi yang Diterapkan',
        focusTags: [
          'Pelayanan Teknis Pelanggan',
          'Instalasi Jaringan',
          'Pemeliharaan Infrastruktur',
          'Penanganan Gangguan',
          'Prosedur Kerja Lapangan',
        ],
      },
      achievement: {
        sectionTitle: 'Prestasi',
        viewCertificateLabel: 'Lihat Sertifikat',
        certificateModalTitle: 'Sertifikat Prestasi',
        closeLabel: 'Tutup sertifikat',
        prevLabel: 'Sebelumnya',
        nextLabel: 'Berikutnya',
        items: [
          {
            id: 'paskibraka-2025',
            title: 'Paskibraka Kabupaten Kudus',
            issuer: 'Kabupaten Kudus',
            year: '2025',
            certificateSrc: MEDIA_CONFIG.achievements.paskibraka,
            certificateLabel: 'Sertifikat Paskibraka 2025',
            certificateAlt: 'Sertifikat Paskibraka Kabupaten Kudus Tahun 2025',
          },
          {
            id: 'pramuka-garuda-2026',
            title: 'Peserta Pramuka Garuda Kwarcab Kudus 2026',
            issuer: 'Kwarcab Kudus',
            year: '2026',
            certificateSrc: MEDIA_CONFIG.achievements.pramukaGaruda,
            certificateLabel: 'Sertifikat Pramuka Garuda 2026',
            certificateAlt: 'Sertifikat Peserta Pramuka Garuda Kwarcab Kudus Tahun 2026',
          },
        ],
      },
      organizations: {
        sectionTitle: 'Organisasi',
        colOrg: 'Organisasi',
        colRole: 'Peran / Jabatan',
        colPeriod: 'Periode',
        items: [
          { name: 'PPI Kabupaten Kudus', role: 'Anggota', period: '2026–sekarang' },
          { name: 'Pramuka Aktif Gugus Depan', role: 'Pemangku Adat', period: '2025/2026' },
          { name: 'Pendidikan Bela Negara', role: 'Kabid Sekretariat', period: '2026–sekarang' },
          { name: 'Pecinta Alam', role: 'Humas', period: '2025/2026' },
          {
            name: 'Korps Kadet Republik Indonesia (KKRI)',
            role: 'Anggota',
            period: '2026–sekarang',
          },
          { name: 'Saka Bhayangkara Polres Kudus', role: 'Anggota', period: '2024/2025' },
        ],
      },
      committees: {
        sectionTitle: 'Kepanitiaan',
        colEvent: 'Kegiatan',
        colDate: 'Tanggal',
        colRole: 'Posisi',
        items: [
          {
            event: 'Penerimaan Tamu Ambalan (PATRA)',
            date: '19 Sep 2025',
            role: 'Sie. Keamanan',
          },
          { event: 'Diksartama PBN', date: '11 Okt 2025', role: 'Sie. Sarpras' },
          {
            event: 'Perkemahan Bantara (PERBAMA)',
            date: '19 Des 2025',
            role: 'Penanggung Jawab',
          },
          {
            event: 'Lengkapkan Cerita Ramadhan Bersama Abirama (LENTERA)',
            date: '7 Mar 2026',
            role: 'Penanggung Jawab',
          },
          {
            event: 'Perkemahan Laksana (PRAKARSA)',
            date: '3 Jul 2026',
            role: 'Penanggung Jawab',
          },
          { event: 'Uji Kenaikan Tingkat Garuda (UKT)', date: '11 Jul 2026', role: 'Sie. Acara' },
          { event: 'Penerimaan Tamu Ambalan', date: '23 Agu 2026', role: 'Penanggung Jawab' },
        ],
      },
    },
    education: {
      number: '05',
      kicker: 'Riwayat Studi',
      title: 'Pendidikan formal',
      accentWord: 'formal',
      items: [
        {
          institution: 'SMK Negeri 2 Kudus',
          program: 'Teknik Jaringan Komputer dan Telekomunikasi (TJKT)',
          period: '2024–sekarang',
          logo: MEDIA_CONFIG.educationLogos.smk,
          logoAlt: 'Logo resmi SMK Negeri 2 Kudus',
        },
        {
          institution: 'SMP Negeri 2 Dawe',
          program: 'Sekolah Menengah Pertama',
          period: '2021–2024',
          logo: MEDIA_CONFIG.educationLogos.smp,
          logoAlt: 'Logo resmi SMP Negeri 2 Dawe Kudus',
        },
        {
          institution: 'SD Negeri 8 Kandangmas',
          program: 'Sekolah Dasar',
          period: '2015–2021',
          logo: MEDIA_CONFIG.educationLogos.sd,
          logoAlt: 'Logo resmi Sekolah Dasar SD Negeri 8 Kandangmas',
        },
      ],
    },
    contact: {
      number: '06',
      kicker: 'Terhubung',
      title: 'Kontak & tautan',
      accentWord: 'tautan',
      subtitle:
        'Terbuka untuk komunikasi seputar studi lanjut Teknik Komputer, peluang magang jaringan, atau kolaborasi teknis di bidang infrastruktur jaringan.',
      emailLabel: 'Email',
      email: 'yudhoo041@gmail.com',
      sendEmail: 'Kirim Email',
      copyEmail: 'Salin Email',
      copiedEmail: 'Email Tersalin',
      downloadCv: 'Unduh CV (PDF)',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      whatsappLabel: 'WhatsApp',
      instagramLabel: 'Instagram',
      newTabHint: 'buka di tab baru',
      socialPlaceholderHint: 'Tautan placeholder ("#") — dapat diperbarui di src/data/media.ts',
    },
    footer: {
      copyright: 'Yudho Rahmat Jati. Portofolio Personal.',
      backToTop: 'Kembali ke Atas',
    },
  },
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Experience',
      education: 'Education',
      contact: 'Contact',
    },
    hero: {
      kicker: 'Digital Portfolio',
      greeting: "Hi, I'm",
      namePrefix: 'Yudho',
      nameAccent: 'Rahmat',
      nameSuffix: 'Jati',
      roleLeft: 'Future Computer Engineering Student',
      roleRight: 'Networking Enthusiast',
      welcomeParagraph:
        'A Computer Network and Telecommunications Engineering student at SMK Negeri 2 Kudus focused on network infrastructure, fiber optics, and computing systems through field internships, networking projects, and student leadership.',
      motto:
        'Keep Learning, Keep Growing, and Ready to Build the Future through Technology.',
      infoItems: [
        { label: 'Class', value: 'XII TKJ 3' },
        { label: 'School', value: 'SMK Negeri 2 Kudus' },
        { label: 'Location', value: 'Kudus, Central Java' },
        { label: 'Primary Goal', value: 'Computer Engineering Degree' },
      ],
      ctaProjects: 'View Projects',
      ctaPdf: 'Download CV',
      scrollAriaLabel: 'Scroll to About section',
      profileSlotLabel: 'Profile Photo',
      profileAlt: 'Formal realistic profile photo of Yudho Rahmat Jati',
      profileAnimeAlt: 'Anime-style illustrated portrait of Yudho Rahmat Jati',
      portraitToggleAriaLabel: 'Switch profile portrait between Real and Anime versions',
      portraitRealLabel: 'Real',
      portraitAnimeLabel: 'Anime',
    },
    about: {
      number: '01',
      kicker: 'Profile Summary',
      title: 'About me',
      accentWord: 'me',
      paragraph:
        'I am a Computer Network and Telecommunications Engineering student at SMK Negeri 2 Kudus with a strong interest in technology, particularly computers and networking. I enjoy learning new things, developing practical skills, and gaining hands-on experience through internships and student organizations. Guided by discipline and responsibility, I continue to grow and prepare myself to pursue higher education in Computer Engineering.',
      keywordsLabel: 'Core Traits',
      keywords: ['Responsible', 'Disciplined', 'Fast learner'],
    },
    skills: {
      number: '02',
      kicker: 'Technical & Personal Competencies',
      title: 'Skill map',
      accentWord: 'map',
      subtitle:
        'An overview of my core networking skills, field hardware & design software tools, and collaborative work ethic.',
      hardTitle: 'Hard Skills',
      softTitle: 'Soft Skills',
      toolsTitle: 'Tools & Equipment',
      allLevelsLabel: 'All',
      levelLegend: [
        { level: 3, label: 'Advanced' },
        { level: 2, label: 'Intermediate' },
        { level: 1, label: 'Basic' },
      ],
      hardSkills: [
        { name: 'Fiber Optic', level: 3, levelLabel: 'Advanced' },
        { name: 'Network Setup', level: 3, levelLabel: 'Advanced' },
        { name: 'Networking', level: 2, levelLabel: 'Intermediate' },
        { name: 'Troubleshooting', level: 2, levelLabel: 'Intermediate' },
        { name: 'MikroTik', level: 2, levelLabel: 'Intermediate' },
        { name: 'Wi-Fi Configuration', level: 2, levelLabel: 'Intermediate' },
        { name: 'Debian Linux', level: 2, levelLabel: 'Intermediate' },
        { name: 'IoT', level: 2, levelLabel: 'Intermediate' },
        { name: 'OS Installation', level: 2, levelLabel: 'Intermediate' },
        { name: 'Microsoft Office', level: 2, levelLabel: 'Intermediate' },
        { name: 'Graphic Design', level: 2, levelLabel: 'Intermediate' },
        { name: 'Hardware Maintenance', level: 1, levelLabel: 'Basic' },
        { name: 'CCTV Installation', level: 1, levelLabel: 'Basic' },
        { name: 'Web Development', level: 1, levelLabel: 'Basic' },
      ],
      tools: [
        {
          id: 'fiber',
          category: 'Fiber Optics',
          items: [
            'Fusion splicer',
            'Cleaver',
            'Optical power meter',
            'OTDR',
            'VFL',
            'Cable pulling tool',
          ],
        },
        {
          id: 'network',
          category: 'Networking',
          items: ['Router/ONT', 'LAN cable', 'Crimping tool', 'LAN tester', 'MikroTik'],
        },
        {
          id: 'software',
          category: 'Software',
          items: ['Microsoft Office', 'Canva', 'Adobe Photoshop', 'CorelDRAW'],
        },
      ],
      softSkills: [
        { name: 'Discipline and Accountability', level: 3, levelLabel: 'Advanced' },
        { name: 'Leadership', level: 3, levelLabel: 'Advanced' },
        { name: 'Organizational Management', level: 3, levelLabel: 'Advanced' },
        { name: 'Creativity and Innovation', level: 3, levelLabel: 'Advanced' },
        { name: 'Communication and Teamwork', level: 2, levelLabel: 'Intermediate' },
        { name: 'Decision-Making', level: 2, levelLabel: 'Intermediate' },
      ],
    },
    projects: {
      number: '03',
      kicker: 'Fieldwork',
      title: 'Featured projects',
      accentWord: 'projects',
      subtitle:
        'Select any project to review its objective, my hands-on responsibilities, outcome, tools used, and field documentation.',
      openDetailLabel: 'View project details',
      labels: {
        duration: 'Duration',
        role: 'Role',
        tools: 'Tools',
        objective: 'Objective',
        myWork: 'My Contributions',
        result: 'Outcome',
        evidence: 'Photo Evidence',
        closeLabel: 'Close project details',
        prevLabel: 'Previous',
        nextLabel: 'Next',
      },
      items: [
        {
          id: 'proyek-1',
          number: 'Project 01',
          title: '±2 KM Fiber Optic Distribution Line Deployment',
          duration: '±2 days',
          role: 'Team member (6-person team)',
          tools: ['fusion splicer', 'cleaver', 'optical power meter', 'cable pulling tools'],
          objective:
            'Build a new network distribution route connecting the central server to the destination area.',
          tasks: [
            'Assisted with route preparation for the distribution cable path',
            'Participated in pulling fiber optic cable along the deployment route',
            'Assisted in completing the distribution line from the server to the new location',
          ],
          result:
            'Installed a ±2 km fiber optic distribution line successfully linking the server to the destination site.',
          photo: MEDIA_CONFIG.projects.project1,
          photoLabel: 'Project 1 Photo',
          photoCaption: 'Cable pulling.',
          photoAlt: 'Project 1 Photo: Pulling ±2 km fiber optic distribution cable',
        },
        {
          id: 'proyek-2',
          number: 'Project 02',
          title: 'Customer Wi-Fi Installation and Configuration',
          duration: '±2–3 hours per customer',
          role: 'Team member (4-person team)',
          tools: ['router/ONT', 'LAN cable', 'crimping tool', 'LAN tester'],
          objective: 'Deliver reliable internet connectivity through customer Wi-Fi networks.',
          tasks: [
            'Assisted in preparing network devices and cabling',
            'Participated in installing customer Wi-Fi equipment',
            'Configured wireless settings and verified internet connectivity',
          ],
          result:
            'Installed and configured customer Wi-Fi networks with verified internet performance after testing.',
          photo: MEDIA_CONFIG.projects.project2,
          photoLabel: 'Project 2 Photo',
          photoCaption: 'Fiber optic cable splicing.',
          photoAlt: 'Project 2 Photo: Fiber optic cable splicing for customer Wi-Fi setup',
        },
        {
          id: 'proyek-3',
          number: 'Project 03',
          title: 'Fiber Optic Fault Identification and Troubleshooting',
          duration: '±1 day per case',
          role: 'Team member (4-person team)',
          tools: ['OTDR', 'optical power meter', 'VFL', 'fusion splicer'],
          objective:
            'Identify fault sources and assist in restoring disrupted fiber optic connections.',
          tasks: [
            'Assisted in inspecting fiber optic line conditions',
            'Helped pinpoint the source of signal loss and line faults',
            'Participated in repairing and restoring the link under technician guidance',
          ],
          result:
            'Troubleshot and resolved fault sources alongside field technicians until customer connectivity was restored.',
          photo: MEDIA_CONFIG.projects.project3,
          photoLabel: 'Project 3 Photo',
          photoCaption: 'Identifying network faults.',
          photoAlt: 'Project 3 Photo: Inspecting and identifying fiber optic network faults',
        },
      ],
    },
    experience: {
      number: '04',
      kicker: 'Track Record',
      title: 'Experience & achievements',
      accentWord: 'achievements',
      pkl: {
        sectionTitle: 'Industrial Internship (PKL)',
        company: 'Loka Net Jaya (LOKA.NET)',
        branch: 'Gebog Branch, Kudus',
        period: 'May 11 – September 11, 2026',
        summary:
          'Hands-on industrial internship in Internet Service Provider (ISP) operations and network infrastructure alongside field technicians — covering installation, maintenance, and customer fault troubleshooting.',
        meta: [
          { label: 'Field', value: 'ISP & Network Infrastructure' },
          { label: 'Location', value: 'Gebog, Kudus' },
          { label: 'Duration', value: '4 Months' },
        ],
        tasksTitle: 'Responsibilities & Hands-On Experience',
        tasks: [
          'Assisted with technical support and customer network inspections.',
          'Participated in installing and maintaining network infrastructure.',
          'Troubleshot internet outages and customer connectivity issues.',
          'Collaborated on field network deployment projects alongside technicians.',
          'Applied standard operating procedures and real-world networking practices.',
        ],
        focusTitle: 'Applied Practice Areas',
        focusTags: [
          'Customer Technical Support',
          'Network Installation',
          'Infrastructure Maintenance',
          'Outage Troubleshooting',
          'Field SOP Execution',
        ],
      },
      achievement: {
        sectionTitle: 'Achievements',
        viewCertificateLabel: 'View Certificate',
        certificateModalTitle: 'Achievement Certificate',
        closeLabel: 'Close certificate',
        prevLabel: 'Previous',
        nextLabel: 'Next',
        items: [
          {
            id: 'paskibraka-2025',
            title: 'Paskibraka Kabupaten Kudus (Regency Flag-Hoisting Squad)',
            issuer: 'Kudus Regency',
            year: '2025',
            certificateSrc: MEDIA_CONFIG.achievements.paskibraka,
            certificateLabel: 'Paskibraka Certificate 2025',
            certificateAlt: 'Certificate of Paskibraka Kabupaten Kudus 2025',
          },
          {
            id: 'pramuka-garuda-2026',
            title: 'Peserta Pramuka Garuda Kwarcab Kudus 2026',
            issuer: 'Kwarcab Kudus',
            year: '2026',
            certificateSrc: MEDIA_CONFIG.achievements.pramukaGaruda,
            certificateLabel: 'Pramuka Garuda Certificate 2026',
            certificateAlt: 'Certificate of Peserta Pramuka Garuda Kwarcab Kudus 2026',
          },
        ],
      },
      organizations: {
        sectionTitle: 'Organizations',
        colOrg: 'Organization',
        colRole: 'Role',
        colPeriod: 'Period',
        items: [
          { name: 'PPI Kabupaten Kudus', role: 'Member', period: '2026–present' },
          { name: 'Pramuka Aktif Gugus Depan', role: 'Pemangku Adat (Tradition Officer)', period: '2025/2026' },
          {
            name: 'Pendidikan Bela Negara',
            role: 'Head of Secretariat Division',
            period: '2026–present',
          },
          { name: 'Pecinta Alam (Nature Club)', role: 'Public Relations', period: '2025/2026' },
          {
            name: 'Korps Kadet Republik Indonesia (KKRI)',
            role: 'Member',
            period: '2026–present',
          },
          { name: 'Saka Bhayangkara Polres Kudus', role: 'Member', period: '2024/2025' },
        ],
      },
      committees: {
        sectionTitle: 'Committees',
        colEvent: 'Event',
        colDate: 'Date',
        colRole: 'Position',
        items: [
          {
            event: 'Penerimaan Tamu Ambalan (PATRA)',
            date: '19 Sep 2025',
            role: 'Security Division',
          },
          { event: 'Diksartama PBN', date: '11 Oct 2025', role: 'Logistics & Facilities' },
          {
            event: 'Perkemahan Bantara (PERBAMA)',
            date: '19 Dec 2025',
            role: 'Person in Charge',
          },
          {
            event: 'Lengkapkan Cerita Ramadhan Bersama Abirama (LENTERA)',
            date: '7 Mar 2026',
            role: 'Person in Charge',
          },
          {
            event: 'Perkemahan Laksana (PRAKARSA)',
            date: '3 Jul 2026',
            role: 'Person in Charge',
          },
          { event: 'Uji Kenaikan Tingkat Garuda (UKT)', date: '11 Jul 2026', role: 'Program Division' },
          { event: 'Penerimaan Tamu Ambalan', date: '23 Aug 2026', role: 'Person in Charge' },
        ],
      },
    },
    education: {
      number: '05',
      kicker: 'Academic Background',
      title: 'Formal education',
      accentWord: 'education',
      items: [
        {
          institution: 'SMK Negeri 2 Kudus',
          program: 'Computer Network and Telecommunications Engineering (TJKT)',
          period: '2024–present',
          logo: MEDIA_CONFIG.educationLogos.smk,
          logoAlt: 'Official crest of SMK Negeri 2 Kudus',
        },
        {
          institution: 'SMP Negeri 2 Dawe',
          program: 'Junior High School',
          period: '2021–2024',
          logo: MEDIA_CONFIG.educationLogos.smp,
          logoAlt: 'Official crest of SMP Negeri 2 Dawe Kudus',
        },
        {
          institution: 'SD Negeri 8 Kandangmas',
          program: 'Elementary School',
          period: '2015–2021',
          logo: MEDIA_CONFIG.educationLogos.sd,
          logoAlt: 'Official emblem of SD Negeri 8 Kandangmas',
        },
      ],
    },
    contact: {
      number: '06',
      kicker: 'Get in Touch',
      title: 'Contact & links',
      accentWord: 'links',
      subtitle:
        'Open to conversations regarding Computer Engineering admissions, networking internships, and technical collaboration in network infrastructure.',
      emailLabel: 'Email',
      email: 'yudhoo041@gmail.com',
      sendEmail: 'Send Email',
      copyEmail: 'Copy Email',
      copiedEmail: 'Email Copied',
      downloadCv: 'Download CV (PDF)',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      whatsappLabel: 'WhatsApp',
      instagramLabel: 'Instagram',
      newTabHint: 'opens in new tab',
      socialPlaceholderHint: 'Placeholder links ("#") — update anytime in src/data/media.ts',
    },
    footer: {
      copyright: 'Yudho Rahmat Jati. Personal Portfolio.',
      backToTop: 'Back to Top',
    },
  },
};
