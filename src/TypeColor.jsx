const TYPE_COLORS = {
  normal: " text-white bg-stone-500",
  fire: " text-white bg-orange-600",
  water: " text-white bg-blue-600",
  electric: " text-slate-900 bg-yellow-400",
  grass: "text-white bg-green-600",
  ice: "text-slate-900 bg-cyan-300",
  fighting: "text-white bg-red-700",
  poison: "text-white bg-purple-600",
  ground: "text-white bg-amber-600",
  flying: "text-white bg-indigo-500",
  psychic: "text-white bg-pink-600",
  bug: " text-white bg-lime-600",
  rock: "text-white bg-yellow-700",
  ghost: "text-white bg-violet-800",
  dragon: "text-white bg-indigo-700",
  dark: "text-white bg-neutral-800",
  steel: "text-white bg-slate-500",
  fairy: "text-slate-900 bg-pink-300",
};

export default function getTypeColor(type) {
  return TYPE_COLORS[type?.toLowerCase()] ?? "bg-slate-200 text-slate-800";
}