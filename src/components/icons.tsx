import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  Agreement01Icon, AlertCircleIcon, Analytics01Icon, ArrowLeft01Icon, ArrowRight01Icon,
  ArrowUpRight01Icon, Award01Icon, BankIcon, Book01Icon, BookOpen01Icon, Bookmark01Icon,
  Briefcase01Icon, Building03Icon, Calendar03Icon, CalendarCheckIn01Icon, Cancel01Icon,
  ChartIncreaseIcon, CheckListIcon, CheckmarkCircle01Icon, Clock01Icon, CompassIcon,
  Copy01Icon, CorporateIcon, CustomerSupportIcon, DashboardSquare01Icon, Delete01Icon,
  Edit01Icon, EyeIcon, File01Icon, FilterIcon, Flag01Icon, Globe02Icon, GraduationScrollIcon,
  HandshakeIcon, HeartCheckIcon, HelpCircleIcon, HierarchyIcon, Home01Icon, Idea01Icon,
  InformationCircleIcon, LibraryIcon, Link01Icon, Location01Icon, LockIcon, Logout01Icon,
  Mail01Icon, ManagerIcon, Medal01Icon, Menu01Icon, Message01Icon, Money01Icon, NetworkIcon,
  News01Icon, Notebook01Icon, Pdf01Icon, PlusSignIcon, Presentation01Icon, QuoteDownIcon,
  RefreshIcon, Route01Icon, SaveIcon, School01Icon, Search01Icon, SentIcon, Settings01Icon,
  Share01Icon, Shield01Icon, ShoppingBag01Icon, SmartPhone01Icon, Tag01Icon, Target01Icon,
  Tick01Icon, Upload01Icon, UserGroupIcon, UserIcon, UserShield01Icon, UserStar01Icon,
  ViewIcon, WhatsappIcon,
} from "@hugeicons/core-free-icons";

/**
 * Central Hugeicons (Stroke Rounded) map for the whole site.
 * Every icon on the site comes from here — no Lucide, no emoji, no hand-drawn
 * UI icons. Icons always stand on their own: never put a circle, square,
 * blob or tinted background behind them.
 */
export const I = {
  agreement: Agreement01Icon,
  alert: AlertCircleIcon,
  analytics: Analytics01Icon,
  arrowLeft: ArrowLeft01Icon,
  arrowRight: ArrowRight01Icon,
  arrowUpRight: ArrowUpRight01Icon,
  award: Award01Icon,
  bank: BankIcon,
  book: Book01Icon,
  bookOpen: BookOpen01Icon,
  bookmark: Bookmark01Icon,
  briefcase: Briefcase01Icon,
  building: Building03Icon,
  calendar: Calendar03Icon,
  calendarCheck: CalendarCheckIn01Icon,
  cancel: Cancel01Icon,
  chartUp: ChartIncreaseIcon,
  checklist: CheckListIcon,
  checkCircle: CheckmarkCircle01Icon,
  clock: Clock01Icon,
  compass: CompassIcon,
  copy: Copy01Icon,
  corporate: CorporateIcon,
  support: CustomerSupportIcon,
  dashboard: DashboardSquare01Icon,
  trash: Delete01Icon,
  edit: Edit01Icon,
  eye: EyeIcon,
  file: File01Icon,
  filter: FilterIcon,
  flag: Flag01Icon,
  globe: Globe02Icon,
  graduation: GraduationScrollIcon,
  handshake: HandshakeIcon,
  heart: HeartCheckIcon,
  help: HelpCircleIcon,
  hierarchy: HierarchyIcon,
  home: Home01Icon,
  idea: Idea01Icon,
  info: InformationCircleIcon,
  library: LibraryIcon,
  link: Link01Icon,
  location: Location01Icon,
  lock: LockIcon,
  logout: Logout01Icon,
  mail: Mail01Icon,
  manager: ManagerIcon,
  medal: Medal01Icon,
  menu: Menu01Icon,
  message: Message01Icon,
  money: Money01Icon,
  network: NetworkIcon,
  news: News01Icon,
  notebook: Notebook01Icon,
  pdf: Pdf01Icon,
  plus: PlusSignIcon,
  presentation: Presentation01Icon,
  quote: QuoteDownIcon,
  refresh: RefreshIcon,
  route: Route01Icon,
  save: SaveIcon,
  school: School01Icon,
  search: Search01Icon,
  send: SentIcon,
  settings: Settings01Icon,
  share: Share01Icon,
  shield: Shield01Icon,
  bag: ShoppingBag01Icon,
  phone: SmartPhone01Icon,
  tag: Tag01Icon,
  target: Target01Icon,
  tick: Tick01Icon,
  upload: Upload01Icon,
  user: UserIcon,
  users: UserGroupIcon,
  userShield: UserShield01Icon,
  userStar: UserStar01Icon,
  view: ViewIcon,
  whatsapp: WhatsappIcon,
} as const;

export type IconName = keyof typeof I;

interface IconProps {
  icon: IconSvgElement;
  size?: number;
  className?: string;
  strokeWidth?: number;
}

/** Stroke Rounded Hugeicon at the site-wide 1.8 stroke. Decorative by default. */
export const Icon = ({ icon, size = 20, className, strokeWidth = 1.8 }: IconProps) => (
  <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />
);
