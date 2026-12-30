import type { HSLColor } from '@/stores/ThemeStore'

const getHSLAStyle = ({ h, s, l }: HSLColor, alpha: number) => {
	return `hsla(${h}deg, ${s}%, ${l}%, ${alpha})`
}

export default getHSLAStyle
