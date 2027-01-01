import type { HSLColor } from "@/stores/ThemeStore";

const getContrastTextClass = (hsl?: HSLColor) =>
	hsl && hsl.l >= 50 ? "text-zinc-950" : "text-zinc-50";

export default getContrastTextClass;
