import type { HSLColor } from "@/stores/ThemeStore";

interface HSLAColor extends HSLColor {
	alpha?: number;
}

const getHSLAStyle = ({ h, s, l, alpha = 1 }: HSLAColor) =>
	`hsla(${h}deg, ${s}%, ${l}%, ${alpha})`;

export default getHSLAStyle;
