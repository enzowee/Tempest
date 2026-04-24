export const MEMBERS = [
  { name: 'Jek', title: 'God Brother', role: 'main', userId: '779420376026578986' },
  { name: 'Levi', title: 'God Brother', role: 'main', userId: '337947514990886913' },
  { name: 'Beez', title: 'God Brother', role: 'main', userId: '477096580038787083' },
  { name: 'Yujin', title: 'Brother', role: 'grid', userId: '887764282186534952' },
  { name: 'Zed', title: 'Brother', role: 'grid', userId: '666526262612852736' },
  { name: 'Popo', title: 'Brother', role: 'grid', userId: '856549680594157569' },
  { name: 'Yugi', title: 'Brother', role: 'grid', userId: '360693687807901696' },
  { name: 'Denver', title: 'Brother', role: 'grid', userId: '695060904953380865' },
  { name: 'Payne', title: 'Brother', role: 'grid', userId: '371199123681968129' },
  { name: 'Ramon', title: 'Brother', role: 'grid', userId: '711123655500759060' },
  { name: 'Sai', title: 'Brother', role: 'grid', userId: '369466248720941056' },
  { name: 'Jxtin', title: 'Brother', role: 'grid', userId: '655089283199402006' },
  { name: 'Vee', title: 'Brother', role: 'grid', userId: '747824030295392256' },
  { name: 'Dwight', title: 'Brother', role: 'grid', userId: '1254690748419543101' },
  { name: 'Rin', title: 'Brother', role: 'grid', userId: '880434224530882590' },
  { name: 'Zee', title: 'Brother', role: 'grid', userId: '1166777385824288768' },
  { name: 'Don', title: 'Brother', role: 'grid', userId: '1174313871012544523' },
  { name: 'Akira', title: 'Brother', role: 'grid', userId: '829990001243848764' },
  { name: 'Jai', title: 'Brother', role: 'grid', userId: '313297414234832896' },
  { name: 'Keishi', title: 'Brother', role: 'grid', userId: '181535706513014794' },
  { name: 'Zukiya', title: 'Brother', role: 'grid', userId: '669173385443541043' },
  { name: 'Ken', title: 'Brother', role: 'grid', userId: '545638336287735858' },
  { name: 'Dre', title: 'Brother', role: 'grid', userId: null },
  { name: 'Chrono', title: 'Brother', role: 'grid', userId: '627826205256843274' },
  { name: 'Wei', title: 'Brother', role: 'grid', userId: '1419732418448851104' },
  { name: 'Daniel', title: 'Brother', role: 'grid', userId: '654618422654533642' },
  { name: 'Haru', title: 'Brother', role: 'grid', userId: '710927751565017248' },
  { name: 'Jaja', title: 'Brother', role: 'grid', userId: '788623936048988162' },
  { name: 'Sela', title: 'Sister', role: 'grid', userId: '801014578749243412' },
  { name: 'Rick', title: 'Brother', role: 'grid', userId: '644884812590743562' },
  { name: 'Fourth', title: 'Brother', role: 'grid', userId: '748619071939149836' },
  { name: 'Rey', title: 'Brother', role: 'grid', userId: '736791499202887753' },
  { name: 'Fuzzy', title: 'Brother', role: 'grid', userId: '812926508804079617' },
  { name: 'Sol', title: 'Brother', role: 'grid', userId: '749628706007548025' },
  { name: 'Enzo', title: 'Brother', role: 'grid', userId: '462342010330677258' },
  { name: 'Symbian', title: 'Brother', role: 'grid', userId: '1494545744751886399' },
  { name: 'Tosh', title: 'Brother', role: 'grid', userId: '914572074356449280' },
  { name: 'Rocco', title: 'Brother', role: 'grid', userId: '251878723094052864' }
]

const DEFAULT_BACKGROUND_GIF =
  'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExbGliMDh0MXV6a3NubjVuZDJ6aHVqd3E4aXZ5bXBmcnlkMHcycnpvbSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/K9LACVFaofvWcReQFW/giphy.gif'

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
    socialLinks: [
     { label: 'YouTube', href: 'https://www.youtube.com/@veanzentpastorfide', icon: 'youtube' },
     { label: 'TikTok', href: 'https://www.tiktok.com/@kielllllllllllllllll', icon: 'tiktok' }
    ]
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
    socialLinks: [
    { label: 'YouTube', href: 'https://www.youtube.com/@zukiyaa', icon: 'youtube' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@kielllllllllllllllll', icon: 'tiktok' }
    ]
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
