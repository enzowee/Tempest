import JekPage from './JekPage'
import LeviPage from './LeviPage'
import BeezPage from './BeezPage'
import YujinPage from './YujinPage'
import ZedPage from './ZedPage'
import PopoPage from './PopoPage'
import YugiPage from './YugiPage'
import DenverPage from './DenverPage'
import PaynePage from './PaynePage'
import RamonPage from './RamonPage'
import SaiPage from './SaiPage'
import JxtinPage from './JxtinPage'
import VeePage from './VeePage'
import DwightPage from './DwightPage'
import RinPage from './RinPage'
import ZeePage from './ZeePage'
import DonPage from './DonPage'
import AkiraPage from './AkiraPage'
import KumaPage from './KumaPage'
import JaiPage from './JaiPage'
import KeishiPage from './KeishiPage'
import ZukiyaPage from './ZukiyaPage'
import KenPage from './KenPage'
import DrePage from './DrePage'
import ChronoPage from './ChronoPage'
import WeiPage from './WeiPage'
import DanielPage from './DanielPage'
import HaruPage from './HaruPage'
import JajaPage from './JajaPage'
import SelaPage from './SelaPage'
import RickPage from './RickPage'
import FouthPage from './FouthPage'
import ReyPage from './ReyPage'
import FuzzyPage from './FuzzyPage'
import SolPage from './SolPage'
import SymbianPage from './SymbianPage'
import ToshPage from './ToshPage'
import RoccoPage from './RoccoPage'

export const MEMBER_PAGE_COMPONENTS = {
  jek: JekPage,
  levi: LeviPage,
  beez: BeezPage,
  yujin: YujinPage,
  zed: ZedPage,
  popo: PopoPage,
  yugi: YugiPage,
  denver: DenverPage,
  payne: PaynePage,
  ramon: RamonPage,
  sai: SaiPage,
  jxtin: JxtinPage,
  vee: VeePage,
  dwight: DwightPage,
  rin: RinPage,
  zee: ZeePage,
  don: DonPage,
  akira: AkiraPage,
  kuma: KumaPage,
  jai: JaiPage,
  keishi: KeishiPage,
  zukiya: ZukiyaPage,
  ken: KenPage,
  dre: DrePage,
  chrono: ChronoPage,
  wei: WeiPage,
  daniel: DanielPage,
  haru: HaruPage,
  jaja: JajaPage,
  sela: SelaPage,
  rick: RickPage,
  fouth: FouthPage,
  rey: ReyPage,
  fuzzy: FuzzyPage,
  sol: SolPage,
  symbian: SymbianPage,
  tosh: ToshPage,
  rocco: RoccoPage
}

export const getMemberPageComponent = (slug = '') => MEMBER_PAGE_COMPONENTS[slug.toLowerCase()] || null
