type BadgeKind = "status" | "severity";

export const getBadgeClasses=(kind: BadgeKind, value: string): string =>{
  const base =
    "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium";

  const v = value.toLowerCase();

  if (kind === "severity") {
    if (v === "critical") return `${base} bg-red-100 text-red-700`;
    if (v === "high") return `${base} bg-orange-100 text-orange-700`;
    if (v === "medium") return `${base} bg-yellow-100 text-yellow-700`;
    if (v === "low") return `${base} bg-emerald-100 text-emerald-700`;
  }

  if (v === "open") return `${base} bg-blue-100 text-blue-700`;
  if (v === "in progress") return `${base} bg-purple-100 text-purple-700`;
  if (v === "resolved") return `${base} bg-emerald-100 text-emerald-700`;

  return `${base} bg-slate-100 text-slate-700`;
}
