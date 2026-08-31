import { RefreshIcon, ShieldIcon, TruckIcon } from "./Icons";

const BADGES = [
  { icon: TruckIcon, title: "Free shipping", detail: "On orders over $75" },
  { icon: RefreshIcon, title: "30-day returns", detail: "Free & easy exchanges" },
  { icon: ShieldIcon, title: "2-year warranty", detail: "Craftsmanship guaranteed" },
];

export function TrustBadges() {
  return (
    <div className="grid grid-cols-1 gap-6 border-y border-line py-8 sm:grid-cols-3">
      {BADGES.map(({ icon: Icon, title, detail }) => (
        <div key={title} className="flex items-center justify-center gap-3 text-center sm:justify-start sm:text-left">
          <Icon className="h-7 w-7 shrink-0 text-gold-dark" />
          <div>
            <p className="text-sm font-medium text-ink">{title}</p>
            <p className="text-xs text-stone">{detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
