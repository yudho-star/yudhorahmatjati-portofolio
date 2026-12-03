/**
 * Konfigurasi terpusat untuk foto profil, dokumentasi proyek/PKL, PDF/CV, dan tautan sosial.
 * Cara mengganti foto asli dengan mudah:
 * 1. Simpan file foto ke folder `public/photos/` (misalnya `public/photos/profil.jpg`).
 * 2. Ubah path di bawah menjadi `'/photos/profil.jpg'` (atau tempel URL gambar langsung).
 */
export const MEDIA_CONFIG = {
  profilePhoto: '/assets/optimized/profile-hero.webp',
  profilePhotoAnime:
    '/assets/aistudio/e9c28cbb-961e-46a7-995f-875efe2ebdc2_20261203_083700_0000_fdd3e692.png',
  projects: {
    project1: '/assets/optimized/project-1.webp',
    project2: '/assets/optimized/project-2.webp',
    project3: '/assets/optimized/project-3.webp',
  },
  achievements: {
    paskibraka: '/assets/optimized/cert-paskibraka.webp',
    pramukaGaruda: '/assets/optimized/cert-pramuka.webp',
  },
  educationLogos: {
    smk: '/assets/optimized/school-smk.webp',
    smp: '/assets/optimized/school-smp.webp',
    sd: '/assets/optimized/school-sd.webp',
  },
} as const;

export const DOCUMENT_LINKS = {
  portfolioPdf:
    '/assets/aistudio/XII_TKJ_3_Yudho_Rahmat_Jati_HariKe1__Portofolio-ID_Revisi_4122177e.pdf',
  cvPdf: '/assets/aistudio/CV_Yudho_Rahmat_Jati_03f5eeb2.pdf',
  heroCvPdf: '/assets/aistudio/CV_Yudho_Rahmat_Jati_03f5eeb2.pdf',
} as const;

export const SOCIAL_LINKS = {
  linkedin: '',
  github: 'https://github.com/yudho-star',
  whatsapp: '',
  instagram: '',
} as const;
