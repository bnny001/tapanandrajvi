// Icons come from Lucide (lucide-react). Components keep using names:
// <Icon name="pin" className="h-5 w-5" />, so the data file stays readable.
import {
  ArrowUpRight,
  ChevronDown,
  Clapperboard,
  Clock,
  Coffee,
  ConciergeBell,
  Crown,
  DoorOpen,
  Drama,
  Droplet,
  EggFried,
  Flag,
  Flame,
  FlameKindling,
  Flower,
  Flower2,
  Gift,
  Heart,
  HeartHandshake,
  House,
  Luggage,
  MapPin,
  Phone,
  Shirt,
  Sparkles,
  TreePalm,
  Trees,
  Utensils,
  UtensilsCrossed,
} from "lucide-react";

const ICONS = {
  // events
  diya: Flame,
  breakfast: EggFried,
  tea: Coffee,
  lunch: Utensils,
  dinner: ConciergeBell,
  mask: Drama,
  film: Clapperboard,
  palm: TreePalm,
  trees: Trees,
  gift: Gift,
  tilak: Droplet,
  sparkle: Sparkles,
  flower: Flower2,
  lotus: Flower,
  crown: Crown,
  procession: Flag,
  door: DoorOpen,
  garland: HeartHandshake,
  fire: FlameKindling,
  luggage: Luggage,
  // UI
  home: House,
  heart: Heart,
  pin: MapPin,
  menu: UtensilsCrossed,
  phone: Phone,
  hanger: Shirt,
  clock: Clock,
  chevron: ChevronDown,
  arrow: ArrowUpRight,
};

export default function Icon({ name, className = "h-5 w-5", strokeWidth = 1.5, filled = false, style }) {
  const Glyph = ICONS[name] ?? Sparkles;
  return <Glyph className={className} style={style} strokeWidth={strokeWidth} fill={filled ? "currentColor" : "none"} aria-hidden />;
}
