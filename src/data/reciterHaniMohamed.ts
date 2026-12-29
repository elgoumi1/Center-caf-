import { Locale } from '../types/marketplace';

export interface ReciterVideo {
  id: string;
  youtubeId: string;
  surahNumber: string;
  titleAr: string;
  titleEn: string;
  videoTitleAr: string;
  videoTitleEn: string;
  duration: string;
  channelName: string;
  channelUrl: string;
  thumbnailUrl: string;
  youtubeUrl: string;
  embedUrl: string;
}

export const HANI_MOHAMED_CHANNEL_URL = 'https://www.youtube.com/@-hanyalazzony';
export const HANI_MOHAMED_CHANNEL_NAME = 'استوديو روائع التلاوات - Rwaea Altilawat Studio';

/**
 * Verified YouTube oEmbed HTTP 200 videos by Qari Hani Mohamed (القارئ هاني محمد)
 * Channel: استوديو روائع التلاوات - Rwaea Altilawat Studio
 */
export const HANI_MOHAMED_VIDEOS: ReciterVideo[] = [
  {
    id: 'al-waqiah',
    youtubeId: 'r78wn-3V4HY',
    surahNumber: '056',
    titleAr: 'سورة الواقعة',
    titleEn: 'Surah Al-Waqi’ah',
    videoTitleAr: 'قارئ جديد خطف قلوب الجميع - سورة الواقعة كاملة القارئ هاني محمد',
    videoTitleEn: "A new reciter who stole everyone's hearts — Surah Al-Waqi'ah full recitation by Hani Mohamed",
    duration: '12:04',
    channelName: HANI_MOHAMED_CHANNEL_NAME,
    channelUrl: HANI_MOHAMED_CHANNEL_URL,
    thumbnailUrl: 'https://i.ytimg.com/vi/r78wn-3V4HY/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=r78wn-3V4HY',
    embedUrl: 'https://www.youtube-nocookie.com/embed/r78wn-3V4HY?rel=0',
  },
  {
    id: 'ar-rahman',
    youtubeId: 'c4itJFVoULc',
    surahNumber: '055',
    titleAr: 'سورة الرحمن',
    titleEn: 'Surah Ar-Rahman',
    videoTitleAr: 'سورة الرحمن كاملة تلاوة يخشع لها القلب القارئ هاني محمد',
    videoTitleEn: 'Surah Ar-Rahman Full Recitation That Will Humble the Heart by Qari Hani Mohamed',
    duration: '11:53',
    channelName: HANI_MOHAMED_CHANNEL_NAME,
    channelUrl: HANI_MOHAMED_CHANNEL_URL,
    thumbnailUrl: 'https://i.ytimg.com/vi/c4itJFVoULc/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=c4itJFVoULc',
    embedUrl: 'https://www.youtube-nocookie.com/embed/c4itJFVoULc?rel=0',
  },
  {
    id: 'al-mulk',
    youtubeId: '6TtGeCFtQYo',
    surahNumber: '067',
    titleAr: 'سورة الملك',
    titleEn: 'Surah Al-Mulk',
    videoTitleAr: 'سورة الملك كاملة المنجية من عذاب القبر بصوت مؤثر جدا للقارئ هاني محمد',
    videoTitleEn: 'Surah Al-Mulk, the Chapter that Saves from the Torment of the Grave, full recitation by Hani Mohamed',
    duration: '9:45',
    channelName: HANI_MOHAMED_CHANNEL_NAME,
    channelUrl: HANI_MOHAMED_CHANNEL_URL,
    thumbnailUrl: 'https://i.ytimg.com/vi/6TtGeCFtQYo/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=6TtGeCFtQYo',
    embedUrl: 'https://www.youtube-nocookie.com/embed/6TtGeCFtQYo?rel=0',
  },
];

export interface ReciterPageCopy {
  menuLabel: string;
  pageTitle: string;
  subtitle: string;
  badgeLabel: string;
  nowPlayingLabel: string;
  watchOnYouTube: string;
  visitChannel: string;
  playlistHeading: string;
  videoCountSuffix: string;
  backHomeLabel: string;
}

export const HANI_MOHAMED_COPY: Record<Locale, ReciterPageCopy> = {
  en: {
    menuLabel: 'Hani Mohamed',
    pageTitle: 'Qari Hani Mohamed',
    subtitle: 'Watch three complete heart-touching Quran recitations by Hani Mohamed from Rwaea Altilawat Studio.',
    badgeLabel: 'Rwaea Altilawat Studio · Video Recitations',
    nowPlayingLabel: 'Now Playing',
    watchOnYouTube: 'Watch on YouTube',
    visitChannel: 'Visit Channel',
    playlistHeading: 'Featured Video Recitations',
    videoCountSuffix: 'videos',
    backHomeLabel: 'Back to Home',
  },
  ar: {
    menuLabel: 'هاني محمد',
    pageTitle: 'القارئ هاني محمد',
    subtitle: 'شاهد ثلاث تلاوات كاملة ومؤثرة من القرآن الكريم بصوت القارئ هاني محمد من استوديو روائع التلاوات.',
    badgeLabel: 'استوديو روائع التلاوات · تلاوات مرئية',
    nowPlayingLabel: 'قيد التشغيل الآن',
    watchOnYouTube: 'مشاهدة على يوتيوب',
    visitChannel: 'زيارة القناة',
    playlistHeading: 'التلاوات المرئية المختارة',
    videoCountSuffix: 'مقاطع فيديو',
    backHomeLabel: 'العودة للرئيسية',
  },
  fr: {
    menuLabel: 'Hani Mohamed',
    pageTitle: 'Qari Hani Mohamed',
    subtitle: 'Regardez trois récitations complètes du Coran par Hani Mohamed depuis Rwaea Altilawat Studio.',
    badgeLabel: 'Rwaea Altilawat Studio · Récitations vidéo',
    nowPlayingLabel: 'En cours de lecture',
    watchOnYouTube: 'Regarder sur YouTube',
    visitChannel: 'Visiter la chaîne',
    playlistHeading: 'Récitations vidéo sélectionnées',
    videoCountSuffix: 'vidéos',
    backHomeLabel: 'Retour à l’accueil',
  },
  es: {
    menuLabel: 'Hani Mohamed',
    pageTitle: 'Qari Hani Mohamed',
    subtitle: 'Mira tres recitaciones completas del Corán de Hani Mohamed desde Rwaea Altilawat Studio.',
    badgeLabel: 'Rwaea Altilawat Studio · Recitaciones en video',
    nowPlayingLabel: 'Reproduciendo ahora',
    watchOnYouTube: 'Ver en YouTube',
    visitChannel: 'Visitar canal',
    playlistHeading: 'Recitaciones en video destacadas',
    videoCountSuffix: 'videos',
    backHomeLabel: 'Volver al inicio',
  },
  de: {
    menuLabel: 'Hani Mohamed',
    pageTitle: 'Qari Hani Mohamed',
    subtitle: 'Sehen Sie drei vollständige Koranrezitationen von Hani Mohamed aus dem Rwaea Altilawat Studio.',
    badgeLabel: 'Rwaea Altilawat Studio · Video-Rezitationen',
    nowPlayingLabel: 'Aktuelle Wiedergabe',
    watchOnYouTube: 'Auf YouTube ansehen',
    visitChannel: 'Kanal besuchen',
    playlistHeading: 'Ausgewählte Video-Rezitationen',
    videoCountSuffix: 'Videos',
    backHomeLabel: 'Zur Startseite',
  },
  it: {
    menuLabel: 'Hani Mohamed',
    pageTitle: 'Qari Hani Mohamed',
    subtitle: 'Guarda tre recitazioni complete del Corano di Hani Mohamed da Rwaea Altilawat Studio.',
    badgeLabel: 'Rwaea Altilawat Studio · Recitazioni video',
    nowPlayingLabel: 'In riproduzione',
    watchOnYouTube: 'Guarda su YouTube',
    visitChannel: 'Visita il canale',
    playlistHeading: 'Recitazioni video in evidenza',
    videoCountSuffix: 'video',
    backHomeLabel: 'Torna alla home',
  },
  pt: {
    menuLabel: 'Hani Mohamed',
    pageTitle: 'Qari Hani Mohamed',
    subtitle: 'Assista a três recitações completas do Alcorão por Hani Mohamed do Rwaea Altilawat Studio.',
    badgeLabel: 'Rwaea Altilawat Studio · Recitações em vídeo',
    nowPlayingLabel: 'Reproduzindo agora',
    watchOnYouTube: 'Assistir no YouTube',
    visitChannel: 'Visitar canal',
    playlistHeading: 'Recitações em vídeo em destaque',
    videoCountSuffix: 'vídeos',
    backHomeLabel: 'Voltar ao início',
  },
  zh: {
    menuLabel: 'Hani Mohamed',
    pageTitle: '诵经师 Hani Mohamed',
    subtitle: '观看来自 Rwaea Altilawat Studio 的 Hani Mohamed 三段完整古兰经诵经视频。',
    badgeLabel: 'Rwaea Altilawat Studio · 视频诵经',
    nowPlayingLabel: '正在播放',
    watchOnYouTube: '在 YouTube 观看',
    visitChannel: '访问频道',
    playlistHeading: '精选诵经视频',
    videoCountSuffix: '个视频',
    backHomeLabel: '返回首页',
  },
  ja: {
    menuLabel: 'Hani Mohamed',
    pageTitle: '朗誦者 Hani Mohamed',
    subtitle: 'Rwaea Altilawat Studio による Hani Mohamed の朗誦動画3本をご覧いただけます。',
    badgeLabel: 'Rwaea Altilawat Studio · 動画朗誦',
    nowPlayingLabel: '再生中',
    watchOnYouTube: 'YouTubeで見る',
    visitChannel: 'チャンネルを見る',
    playlistHeading: '注目の朗誦動画',
    videoCountSuffix: '本の動画',
    backHomeLabel: 'ホームに戻る',
  },
  tr: {
    menuLabel: 'Hani Mohamed',
    pageTitle: 'Hafız Hani Mohamed',
    subtitle: 'Rwaea Altilawat Studio tarafından yayınlanan Hani Mohamed’in üç tam Kur’an tilavet videosunu izleyin.',
    badgeLabel: 'Rwaea Altilawat Studio · Video Tilavetler',
    nowPlayingLabel: 'Şimdi Oynatılıyor',
    watchOnYouTube: 'YouTube’da İzle',
    visitChannel: 'Kanalı Ziyaret Et',
    playlistHeading: 'Öne Çıkan Video Tilavetler',
    videoCountSuffix: 'video',
    backHomeLabel: 'Ana Sayfaya Dön',
  },
};
