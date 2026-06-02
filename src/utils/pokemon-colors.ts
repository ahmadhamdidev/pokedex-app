export interface TypeStyle {
  bg: string; // bg class for badges/etc
  border: string; // border class
  text: string; // text color class
  gradient: string; // gradient for card backgrounds
  glow: string; // glow shadow color
}

export const typeStyles: Record<string, TypeStyle> = {
  normal: {
    bg: "bg-zinc-100 dark:bg-zinc-800",
    border: "border-zinc-300 dark:border-zinc-700",
    text: "text-zinc-800 dark:text-zinc-200",
    gradient: "from-zinc-100 to-zinc-200 dark:from-zinc-900 dark:to-zinc-800",
    glow: "shadow-zinc-500/20",
  },
  fire: {
    bg: "bg-rose-100 dark:bg-rose-950/50",
    border: "border-rose-300 dark:border-rose-800",
    text: "text-rose-700 dark:text-rose-300",
    gradient:
      "from-orange-500/10 to-rose-500/20 dark:from-orange-950/20 dark:to-rose-950/40",
    glow: "shadow-rose-500/20",
  },
  water: {
    bg: "bg-blue-100 dark:bg-blue-950/50",
    border: "border-blue-300 dark:border-blue-800",
    text: "text-blue-700 dark:text-blue-300",
    gradient:
      "from-blue-400/10 to-indigo-600/20 dark:from-blue-950/20 dark:to-indigo-950/40",
    glow: "shadow-blue-500/20",
  },
  grass: {
    bg: "bg-emerald-100 dark:bg-emerald-950/50",
    border: "border-emerald-300 dark:border-emerald-800",
    text: "text-emerald-700 dark:text-emerald-300",
    gradient:
      "from-emerald-400/10 to-teal-600/20 dark:from-emerald-950/20 dark:to-teal-950/40",
    glow: "shadow-emerald-500/20",
  },
  electric: {
    bg: "bg-amber-100 dark:bg-amber-950/50",
    border: "border-amber-300 dark:border-amber-700",
    text: "text-amber-700 dark:text-amber-300",
    gradient:
      "from-yellow-400/10 to-amber-500/20 dark:from-yellow-950/20 dark:to-amber-950/40",
    glow: "shadow-yellow-500/20",
  },
  ice: {
    bg: "bg-cyan-100 dark:bg-cyan-950/50",
    border: "border-cyan-300 dark:border-cyan-800",
    text: "text-cyan-700 dark:text-cyan-300",
    gradient:
      "from-cyan-300/10 to-blue-500/20 dark:from-cyan-950/20 dark:to-blue-950/40",
    glow: "shadow-cyan-500/20",
  },
  fighting: {
    bg: "bg-orange-100 dark:bg-orange-950/50",
    border: "border-orange-300 dark:border-orange-800",
    text: "text-orange-700 dark:text-orange-300",
    gradient:
      "from-orange-600/10 to-red-700/20 dark:from-orange-950/20 dark:to-red-950/40",
    glow: "shadow-orange-500/20",
  },
  poison: {
    bg: "bg-purple-100 dark:bg-purple-950/50",
    border: "border-purple-300 dark:border-purple-800",
    text: "text-purple-700 dark:text-purple-300",
    gradient:
      "from-purple-500/10 to-fuchsia-700/20 dark:from-purple-950/20 dark:to-fuchsia-950/40",
    glow: "shadow-purple-500/20",
  },
  ground: {
    bg: "bg-amber-100 dark:bg-amber-950/50",
    border: "border-amber-300 dark:border-amber-800",
    text: "text-amber-800 dark:text-amber-300",
    gradient:
      "from-amber-600/10 to-yellow-800/20 dark:from-amber-950/20 dark:to-yellow-950/40",
    glow: "shadow-amber-600/20",
  },
  flying: {
    bg: "bg-sky-100 dark:bg-sky-950/50",
    border: "border-sky-300 dark:border-sky-800",
    text: "text-sky-700 dark:text-sky-300",
    gradient:
      "from-sky-300/10 to-indigo-400/20 dark:from-sky-950/20 dark:to-indigo-950/40",
    glow: "shadow-sky-500/20",
  },
  psychic: {
    bg: "bg-pink-100 dark:bg-pink-950/50",
    border: "border-pink-300 dark:border-pink-800",
    text: "text-pink-700 dark:text-pink-300",
    gradient:
      "from-pink-400/10 to-purple-600/20 dark:from-pink-950/20 dark:to-purple-950/40",
    glow: "shadow-pink-500/20",
  },
  bug: {
    bg: "bg-lime-100 dark:bg-lime-950/50",
    border: "border-lime-300 dark:border-lime-800",
    text: "text-lime-700 dark:text-lime-300",
    gradient:
      "from-lime-500/10 to-emerald-600/20 dark:from-lime-950/20 dark:to-emerald-950/40",
    glow: "shadow-lime-500/20",
  },
  rock: {
    bg: "bg-stone-100 dark:bg-stone-800",
    border: "border-stone-300 dark:border-stone-700",
    text: "text-stone-700 dark:text-stone-300",
    gradient:
      "from-stone-500/10 to-stone-700/20 dark:from-stone-900 dark:to-stone-800",
    glow: "shadow-stone-500/20",
  },
  ghost: {
    bg: "bg-violet-100 dark:bg-violet-950/50",
    border: "border-violet-300 dark:border-violet-800",
    text: "text-violet-700 dark:text-violet-300",
    gradient:
      "from-violet-800/10 to-indigo-950/20 dark:from-violet-950/20 dark:to-indigo-950/40",
    glow: "shadow-violet-500/20",
  },
  dragon: {
    bg: "bg-indigo-100 dark:bg-indigo-950/50",
    border: "border-indigo-300 dark:border-indigo-800",
    text: "text-indigo-700 dark:text-indigo-300",
    gradient:
      "from-indigo-500/10 to-purple-800/20 dark:from-indigo-950/20 dark:to-purple-950/40",
    glow: "shadow-indigo-500/20",
  },
  dark: {
    bg: "bg-slate-200 dark:bg-slate-800",
    border: "border-slate-400 dark:border-slate-700",
    text: "text-slate-800 dark:text-slate-200",
    gradient:
      "from-slate-700/10 to-slate-900/20 dark:from-slate-950/30 dark:to-slate-900/50",
    glow: "shadow-slate-800/20",
  },
  steel: {
    bg: "bg-slate-100 dark:bg-slate-800",
    border: "border-slate-300 dark:border-slate-700",
    text: "text-slate-700 dark:text-slate-300",
    gradient:
      "from-slate-400/10 to-slate-600/20 dark:from-slate-950/20 dark:to-slate-800/40",
    glow: "shadow-slate-500/20",
  },
  fairy: {
    bg: "bg-pink-50 dark:bg-pink-950/30",
    border: "border-pink-200 dark:border-pink-800",
    text: "text-pink-600 dark:text-pink-300",
    gradient:
      "from-pink-300/10 to-rose-400/20 dark:from-pink-950/20 dark:to-rose-950/40",
    glow: "shadow-pink-400/20",
  },
};

export function getTypeStyle(type: string): TypeStyle {
  return typeStyles[type.toLowerCase()] || typeStyles.normal;
}

export function formatPokemonName(name: string): string {
  if (!name) return "";
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
