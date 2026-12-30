import type { HSLColor } from '@/stores/ThemeStore'
import getHSLAStyle from '@/utils/color/getHSLAStyle'
import getHSLStyle from '@/utils/color/getHSLStyle'

type TGetStylesByAccentColor = {
	hsl?: HSLColor
	theme: 'light' | 'dark'
}

const getStylesByAccentColor = ({
	hsl,
	theme: _theme,
}: TGetStylesByAccentColor) => {
	const bgColorStyle = hsl ? { backgroundColor: getHSLStyle(hsl) } : {}
	const bgColorOpaqueStyle = hsl
		? { backgroundColor: getHSLAStyle(hsl, 0.2) }
		: {}
	const bgColorLightStyle = hsl
		? { backgroundColor: getHSLStyle({ ...hsl, l: hsl.l + 10 }) }
		: {}
	const bgColorDarkStyle = hsl
		? { backgroundColor: getHSLStyle({ ...hsl, l: hsl.l - 8 }) }
		: {}
	const fillColorStyle = hsl ? { fill: getHSLStyle(hsl) } : {}
	const textColorStyle = hsl ? { color: getHSLStyle(hsl) } : {}

	const isBgLight = hsl && hsl.l >= 50

	const textContrastClass = isBgLight ? 'text-zinc-950' : 'text-zinc-50'

	const scrollbarColorStyle = hsl
		? ({
				scrollbarColor: `${getHSLStyle(hsl)} transparent`,
			} as React.CSSProperties)
		: {}

	const hslColorStyle = hsl ? getHSLStyle(hsl) : {}

	const getColorWithChanges = ({
		h,
		s,
		l,
	}: {
		h?: number
		s?: number
		l?: number
	}): React.CSSProperties | undefined => {
		if (!hsl) return undefined
		const color = { ...hsl }
		if (h) color.h = h
		if (s) color.s = s
		if (l) color.l = l
		return { backgroundColor: getHSLStyle(color) }
	}

	return {
		hslColorStyle,
		bgColorStyle,
		bgColorOpaqueStyle,
		bgColorLightStyle,
		bgColorDarkStyle,
		fillColorStyle,
		textColorStyle,
		textContrastClass,
		scrollbarColorStyle,
		getColorWithChanges,
	}
}

export default getStylesByAccentColor
