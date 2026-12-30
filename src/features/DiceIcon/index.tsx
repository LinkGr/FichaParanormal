import { twMerge } from "tailwind-merge";

import SvgIcon from "@/features/DiceIcon/components/SvgIcon";
import {
	diceContainerVariants,
	diceTextVariants,
} from "@/features/DiceIcon/style/diceVariants";
import { textAlign } from "@/features/DiceIcon/style/textAlign";
import type { TDiceIcon } from "@/features/DiceIcon/types/TDiceIcon";
import ThemeStore from "@/stores/ThemeStore";

const DiceIcon = ({
	diceStep = 4,
	showNumber = false,
	size,
	containerClassName,
	textClassName,
	diceIconClassName,
}: TDiceIcon) => {
	const { h, s, l } = ThemeStore((state) => state.accentColorHsl);

	return (
		<div
			className={twMerge(
				diceContainerVariants({ size: size }),
				containerClassName,
			)}
		>
			{showNumber && (
				<span
					className={twMerge(
						diceTextVariants({ size: size }),
						textAlign[diceStep],
						textClassName,
					)}
				>
					{diceStep}
				</span>
			)}
			<SvgIcon
				diceStep={diceStep}
				className={twMerge(
					"absolute top-0 left-0 z-1 aspect-square w-full fill-variable-dark stroke-0",
					diceIconClassName,
				)}
				style={
					{
						"--h": h,
						"--s": `${s}%`,
						"--l": `${l}%`,
					} as React.CSSProperties
				}
			/>
		</div>
	);
};

export default DiceIcon;
