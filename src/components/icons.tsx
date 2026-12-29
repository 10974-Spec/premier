import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { Agreement01Icon, AlertCircleIcon, Analytics01Icon, ArrowLeft01Icon, ArrowRight01Icon, BankIcon, Book01Icon, BookOpen01Icon, Briefcase01Icon, Building03Icon, Calendar03Icon, CalendarCheckIn01Icon, Cancel01Icon, ChartIncreaseIcon, CheckmarkCircle01Icon, Clock01Icon, CompassIcon, Copy01Icon, DashboardSquare01Icon, Delete01Icon, EyeIcon, File01Icon, Globe02Icon, GraduationScrollIcon, HandshakeIcon, HeartCheckIcon, HelpCircleIcon, HierarchyIcon, Idea01Icon, Location01Icon, LockIcon, Logout01Icon, Mail01Icon, Menu01Icon, Message01Icon, News01Icon, PlusSignIcon, SaveIcon, Search01Icon, SentIcon, Share01Icon, Shield01Icon, ShoppingBag01Icon, SmartPhone01Icon, Target01Icon, Tick01Icon, Upload01Icon, UserIcon, UserGroupIcon, UserStar01Icon, WhatsappIcon } from "@hugeicons/core-free-icons";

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
  bank: BankIcon,
  book: Book01Icon,
  bookOpen: BookOpen01Icon,
  briefcase: Briefcase01Icon,
  building: Building03Icon,
  calendar: Calendar03Icon,
  calendarCheck: CalendarCheckIn01Icon,
  cancel: Cancel01Icon,
  chartUp: ChartIncreaseIcon,
  checkCircle: CheckmarkCircle01Icon,
  clock: Clock01Icon,
  compass: CompassIcon,
  copy: Copy01Icon,
  dashboard: DashboardSquare01Icon,
  trash: Delete01Icon,
  eye: EyeIcon,
  file: File01Icon,
  globe: Globe02Icon,
  graduation: GraduationScrollIcon,
  handshake: HandshakeIcon,
  heart: HeartCheckIcon,
  help: HelpCircleIcon,
  hierarchy: HierarchyIcon,
  idea: Idea01Icon,
  location: Location01Icon,
  lock: LockIcon,
  logout: Logout01Icon,
  mail: Mail01Icon,
  menu: Menu01Icon,
  message: Message01Icon,
  news: News01Icon,
  plus: PlusSignIcon,
  save: SaveIcon,
  search: Search01Icon,
  send: SentIcon,
  share: Share01Icon,
  shield: Shield01Icon,
  bag: ShoppingBag01Icon,
  phone: SmartPhone01Icon,
  target: Target01Icon,
  tick: Tick01Icon,
  upload: Upload01Icon,
  user: UserIcon,
  users: UserGroupIcon,
  userStar: UserStar01Icon,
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
