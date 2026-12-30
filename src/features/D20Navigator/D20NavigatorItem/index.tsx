import type { ElementType } from "react";
import { NavLink, type NavLinkProps } from "react-router";
import { twMerge, type ClassNameValue } from "tailwind-merge";

import LabeledIcon from "@/components/UI/others/LabeledIcon";
import NavigationStore from "@/stores/NavigationStore";
import ThemeStore from "@/stores/ThemeStore";
import getStylesByAccentColor from "@/utils/color/getStylesByAccentColor";

interface TD20NavigatorItem extends Omit<NavLinkProps, "draggable"> {
	Icon: ElementType;
	label: string;
}

const D20NavigatorItem = ({
	Icon,
	label,
	className,
	style,
	...props
}: TD20NavigatorItem) => {
	const { h, s, l } = ThemeStore((state) => state.accentColorHsl);
	const theme = ThemeStore((state) => state.theme);
	const { textContrastClass } = getStylesByAccentColor({
		hsl: { h, s, l },
		theme,
	});
	const closeNavigation = NavigationStore((state) => state.closeNavigation);

	return (
		<NavLink
			onClick={closeNavigation}
			className={twMerge(
				`absolute flex size-19 flex-col items-center justify-center gap-1 rounded-[3000px] bg-variable transition-colors hover:bg-variable-light`,
				textContrastClass,
				className as ClassNameValue,
			)}
			draggable={false}
			style={
				{
					"--h": h,
					"--s": `${s}%`,
					"--l": `${l}%`,
				} as React.CSSProperties
			}
			{...props}
		>
			<LabeledIcon
				Icon={Icon}
				label={label}
				className={textContrastClass}
			/>
		</NavLink>
	);
};

export default D20NavigatorItem;
