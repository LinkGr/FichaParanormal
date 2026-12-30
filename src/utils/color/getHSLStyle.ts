import type { HSLColor } from '@/stores/ThemeStore'

const getHSLStyle = ({ h, s, l }: HSLColor) => {
	return `hsl(${h}deg, ${s}%, ${l}%)`
}

export default getHSLStyle
