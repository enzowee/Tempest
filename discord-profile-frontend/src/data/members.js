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
  { name: 'Rocco', title: 'Brother', role: 'grid', userId: '251878723094052864' },
  { name: 'Deither', title: 'Brother', role: 'grid', userId: '850372491556814849' },
  { name: 'Kuma', title: 'Brother', role: 'grid', userId: '499908800296255488' },
  { name: 'Cardo', title: 'Brother', role: 'grid', userId: '755835906249981983' }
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
    backgroundGifUrl: 'https://i.gifer.com/5IUl.gif', // https://i.gifer.com/5IUl.gif
    youtubeVideoId: 'g4LXF5Lq2BA',
    musicStartSeconds: 19,
    showMusicDock: true,
    socialLinks: [
      { label: 'TikTok', href: 'https://www.tiktok.com/@1shanglyf', icon: 'tiktok' },
      { label: 'Github', href: 'https://github.com/enzowee', icon: 'github' }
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
    backgroundGifUrl: 'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExbnpncTZpNzJvbzFjZm00OWh2YXUxM2prdjdqZGEzcnNsbHI3OHljMyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/7hs104girnRKxvtoOZ/giphy.gif',
    youtubeVideoId: 'A8vCSJwdq7c',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: [
      { label: 'YouTube', href: 'https://www.youtube.com/@yjintmpst', icon: 'youtube' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@_oyasumi07?_r=1&_t=ZS-95rO6qNs2gD', icon: 'tiktok' }
    ]
  },
  zed: {
    backgroundGifUrl: 'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2Jla2hmNnptbnF2ajQ3eno1OTdyYzhmMmVwM2F0cHdoYzRrZ2lkaSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/J9WeFYwiv0jcxE78q0/giphy.gif',
    youtubeVideoId: 'VWoIpDVkOH0',
    musicStartSeconds: 1,
    showMusicDock: false,
    socialLinks: [
      { label: 'Youtube', href: 'https://www.youtube.com/@Zedx69ers', icon: 'youtube' }
    ]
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
    backgroundGifUrl: 'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExaG1mMmNhdTA2NjlyN3Jyd2FpcDRiYmphM2JlNnc0MnFyYmpnZHdsMCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ErGNlNlD4DOGiCEtAD/giphy.gif',
    youtubeVideoId: '4WcD2ncHMVs',
    musicStartSeconds: 48,
    showMusicDock: false,
    socialLinks: [
      { label: 'YouTube', href: 'https://www.youtube.com/@saitmpstlee', icon: 'youtube' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@saiswyz', icon: 'tiktok' },
      { label: 'Instagram', href: 'https://www.instagram.com/saixxiv/', icon: 'instagram' }
    ]
  },
  jxtin: {
    backgroundGifUrl: 'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExbHhtazF5azM2cW1hN2l0N3lzemJkcnZ3dWg1ZTVyN3EwNTlrcXBmayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/2ZnQXp2hRx7w1YM9dW/giphy.gif',
    youtubeVideoId: 'T8DLCWW6EpY',
    musicStartSeconds: 63,
    showMusicDock: false,
    socialLinks: [
      { label: 'YouTube', href: 'https://www.youtube.com/@JxtnTempest', icon: 'youtube' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@oblvcks', icon: 'tiktok' }
    ]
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
    youtubeVideoId: 'LnqItp2XlQo',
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
    youtubeVideoId: 'Q_ljNRC8qqM',
    musicStartSeconds: 50,
    showMusicDock: false,
    socialLinks: [
      { label: 'YouTube', href: 'https://www.youtube.com/@Ken_Acosta', icon: 'youtube' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@kdreyessss?lang=en', icon: 'tiktok' },
      { label: 'Instagram', href: 'https://www.instagram.com/defnotttkenn/', icon: 'instagram' }
    ]
  },
  deither: {
    backgroundGifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYmpzem00dmhybzluY3AycGVyN3QzZ2lvcG5wM3QyaGNmMXFwcmQ2ZSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/fRFK42AiiLDgs/giphy.gif',
    youtubeVideoId: '7LFycuPVpuY',
    musicStartSeconds: 35,
    showMusicDock: false,
    socialLinks: [
      { label: 'YouTube', href: 'https://www.youtube.com/@itsurboydeither', icon: 'youtube' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@itsurboydeither', icon: 'tiktok' }
    ]
  },
  chrono: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  wei: {
    backgroundGifUrl: 'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExdGE2aGhland1MjM0a3cxeXRybGRyenc5NjYyampoYW9meWsyeWVjaCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/4GAtFFshEFP3foLzVT/giphy.gif',
    youtubeVideoId: 'ocpDEOXABWg',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: [
      { label: 'YouTube', href: 'https://www.youtube.com/@weii-777', icon: 'youtube' },
      { label: 'Spotify', href: 'https://open.spotify.com/user/31z6paqe2cexrolbrnrvfk4g6bde?si=72034a7f46864d85&nd=1&dlsi=fe298b9091eb4063', icon: 'spotify' }
    ]
  },
  daniel: {
    backgroundGifUrl: 'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExaDZvbWU2dTJwc20wOGc4MmZnOXNhcWE3bzA0Nmc5emZyYTJyN3VkYiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/6zWgELYmm11CM0ZKCM/giphy.gif',
    youtubeVideoId: '2mYCT7n95_4',
    musicStartSeconds: 73,
    showMusicDock: false,
    socialLinks: [
      { label: 'Instagram', href: 'https://www.instagram.com/dadadadandelion/', icon: 'instagram' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@danietmpst', icon: 'tiktok' }
    ]
  },
  haru: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: 'YObKgb18mbU',
    musicStartSeconds: 319,
    showMusicDock: false,
    socialLinks: [
      { label: 'YouTube', href: 'https://www.youtube.com/@plhrry', icon: 'youtube' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@plhrry', icon: 'tiktok' },
      { label: 'Instagram', href: 'https://www.instagram.com/plhrry/', icon: 'instagram' }
    ]
  },
  jaja: {
    backgroundGifUrl: 'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ25jZ2lxbjMzdHkwZG5yMzRsNmdlenRiaWVjanZxY2w5cnVjaXAyYyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/863xJ7takpMLP9Ojof/giphy.gif',
    youtubeVideoId: 'iAsg3H6fO6w',
    musicStartSeconds: 105,
    showMusicDock: false,
    socialLinks: [
      { label: 'YouTube', href: 'https://www.youtube.com/@YowitsmeJA', icon: 'youtube' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@hiitsjaaaaaa', icon: 'tiktok' }
    ]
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
    backgroundGifUrl: 'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExY3IwY3Q2b2UxdW5hbXE2dHBmdnloNDlseTNvdGdvcHZ5dnhpMDJ3YiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/OitWbK4cdUaQtCDfLC/giphy.gif',
    youtubeVideoId: 'ZIjSBS5GcIY',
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
    backgroundGifUrl: 'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExb2xrbnk3Znc5eDV5aTNrYXZsdGt3dnlwcTVqNDZwdmwxYXl0MTBuMCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/oXOpcFYp0UVlTMQkOq/giphy.gif',
    youtubeVideoId: 'M6ZZKNPrSPw',
    musicStartSeconds: 62,
    showMusicDock: false,
    socialLinks: [
      { label: 'YouTube', href: 'https://www.youtube.com/@symbianswish', icon: 'youtube'},
        { label: 'Kickstarter', href: 'https://kick.com/symbian-frag', icon: 'kick' }
    ]
  },
  tosh: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  rocco: {
    backgroundGifUrl: 'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExcGZ4N3J3a3BsanVsdG1kZ2J2aTltbnpzZncyaDkxbXp5bWJlMGZ5cyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ACNjnZSKlqPGwxcSi6/giphy.gif',
    youtubeVideoId: 'nNJkh92SwUk',
    musicStartSeconds: 33,
    showMusicDock: false,
    socialLinks: [
      { label: 'YouTube', href: 'https://www.youtube.com/@roccoswish', icon: 'youtube' },
      { label: 'Instagram', href: 'https://www.instagram.com/lemxry_/', icon: 'instagram' },
      { label: 'Spotify', href: 'https://open.spotify.com/user/mkgyxf6h21yht7p6bjqr1g3mf?si=3eae748c6b1044e6', icon: 'spotify' }
    ]
  },
  kuma: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  cardo: {
    backgroundGifUrl: DEFAULT_BACKGROUND_GIF,
    youtubeVideoId: '',
    musicStartSeconds: 0,
    showMusicDock: false,
    socialLinks: []
  },
  sachi: {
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
