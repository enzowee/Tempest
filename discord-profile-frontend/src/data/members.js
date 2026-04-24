export const MEMBERS = [
  { name: 'Jek', title: 'God Brother', role: 'main', userId: '935895452430270504' },
  { name: 'Levi', title: 'God Brother', role: 'main', userId: '1496144972544737310' },
  { name: 'Beez', title: 'God Brother', role: 'main', userId: '477096580038787083' },
  { name: 'Yujin', title: 'Brother', role: 'grid', userId: null },
  { name: 'Zed', title: 'Brother', role: 'grid', userId: null },
  { name: 'Popo', title: 'Brother', role: 'grid', userId: null },
  { name: 'Yugi', title: 'Brother', role: 'grid', userId: null },
  { name: 'Denver', title: 'Brother', role: 'grid', userId: null },
  { name: 'Payne', title: 'Brother', role: 'grid', userId: null },
  { name: 'Ramon', title: 'Brother', role: 'grid', userId: null },
  { name: 'Sai', title: 'Brother', role: 'grid', userId: null },
  { name: 'Jxtin', title: 'Brother', role: 'grid', userId: null },
  { name: 'Vee', title: 'Brother', role: 'grid', userId: null },
  { name: 'Dwight', title: 'Brother', role: 'grid', userId: null },
  { name: 'Rin', title: 'Brother', role: 'grid', userId: null },
  { name: 'Zee', title: 'Brother', role: 'grid', userId: null },
  { name: 'Don', title: 'Brother', role: 'grid', userId: null },
  { name: 'Akira', title: 'Brother', role: 'grid', userId: null },
  { name: 'Kuma', title: 'Brother', role: 'grid', userId: null },
  { name: 'Jai', title: 'Brother', role: 'grid', userId: null },
  { name: 'Keishi', title: 'Brother', role: 'grid', userId: null },
  { name: 'Zukiya', title: 'Brother', role: 'grid', userId: null },
  { name: 'Ken', title: 'Brother', role: 'grid', userId: null },
  { name: 'Dre', title: 'Brother', role: 'grid', userId: null },
  { name: 'Chrono', title: 'Brother', role: 'grid', userId: null },
  { name: 'Wei', title: 'Brother', role: 'grid', userId: null },
  { name: 'Daniel', title: 'Brother', role: 'grid', userId: null },
  { name: 'Haru', title: 'Brother', role: 'grid', userId: null },
  { name: 'Jaja', title: 'Brother', role: 'grid', userId: null },
  { name: 'Sela', title: 'Sister', role: 'grid', userId: null },
  { name: 'Rick', title: 'Brother', role: 'grid', userId: null },
  { name: 'Fourth', title: 'Brother', role: 'grid', userId: null },
  { name: 'Rey', title: 'Brother', role: 'grid', userId: null },
  { name: 'Fuzzy', title: 'Brother', role: 'grid', userId: null },
  { name: 'Sol', title: 'Brother', role: 'grid', userId: null },
  { name: 'Enzo', title: 'Brother', role: 'grid', userId: '462342010330677258' },
  { name: 'Symbian', title: 'Brother', role: 'grid', userId: null },
  { name: 'Tosh', title: 'Brother', role: 'grid', userId: null },
  { name: 'Rocco', title: 'Brother', role: 'grid', userId: null }
]

const DEFAULT_BACKGROUND_GIF =
  'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExYWJjeTJqcDQ5MXRnNXNpZWp2bW5xbzQ4d3ExNGJwcnF3ZDJlZjFyaSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/nnhG389qbJbfwSyX7E/giphy.gif'

const DEFAULT_MEMBER_PREFERENCES = {
  backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
  youtubeVideoId: '34Pl2DTuwoQ',
  musicStartSeconds: 30,
  socialLinks: [],
  showMusicDock: false
}

const MEMBER_PREFERENCES = {
  enzo: {
    backgroundGifUrl: 'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExN2hweTQ1bHNrNWNseG5sbHR6ZDM0NGFoYzR5NnU2emJhYjYyd3N6NSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/qyUJmARdRq7HlQgT5Z/giphy.gif',
    youtubeVideoId: 'NNtMnerQsUw',
    musicStartSeconds: 30,
    showMusicDock: true,
    socialLinks: [
      { label: 'YouTube', href: 'https://www.youtube.com/@prcvltmpst', icon: 'youtube' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@1shanglyf', icon: 'tiktok' }
    ]
  },
  jek: {
    backgroundGifUrl: 'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExMjNhZWNtM214NmJlNHo2Yzh1d2ZpdWR4eDlicXlqaWpieDdhNmg2YyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/fDbeiaKzp9QFQzawvg/giphy.gif',
    youtubeVideoId: 'BclvXp0t-G0',
    musicStartSeconds: 30,
    showMusicDock: true,
    socialLinks: []
  },
  levi: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: 'QvsQ9hYKq7c',
    musicStartSeconds: 0,
    showMusicDock: true,
    socialLinks: []
  },
  beez: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: 'UqSww10eeKw',
    musicStartSeconds: 30,
    showMusicDock: true,
    socialLinks: []
  },
  yujin: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  zed: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  popo: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  yugi: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  denver: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  payne: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  ramon: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  sai: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  jxtin: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  vee: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  dwight: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  rin: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  zee: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  don: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  akira: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  kuma: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  jai: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  keishi: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  zukiya: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  ken: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  dre: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  chrono: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  wei: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  daniel: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  haru: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  jaja: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  sela: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  rick: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  fourth: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  rey: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  fuzzy: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  sol: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  symbian: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  tosh: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  rocco: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  }
}

export const toMemberSlug = (name = '') =>
  name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')

export const findMemberBySlug = (slug = '') => {
  const normalized = slug.trim().toLowerCase()
  return MEMBERS.find((member) => toMemberSlug(member.name) === normalized)
}

export const getMemberPreferences = (slug = '') => {
  const normalized = slug.trim().toLowerCase()
  const customPreferences = MEMBER_PREFERENCES[normalized] || {}

  return {
    ...DEFAULT_MEMBER_PREFERENCES,
    ...customPreferences,
    socialLinks: customPreferences.socialLinks || DEFAULT_MEMBER_PREFERENCES.socialLinks
  }
}
