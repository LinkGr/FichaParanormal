import { twMerge } from "tailwind-merge";

import SvgIcon from "@/features/DiceIcon/components/SvgIcon";
import {
	diceContainerVariants,
	diceTextVariants,
} from "@/features/DiceIcon/style/diceVariants";
import { textAlign } from "@/features/DiceIcon/style/textAlign";
import type { TDiceIcon } from "@/features/DiceIcon/types/TDiceIcon";
import getContrastTextClass from "@/utils/color/getContrastTextClass";
import ThemeStore from "@/stores/ThemeStore";

const DiceIcon = ({
	diceStep = 4,
	showNumber = false,
	size,
	containerClassName,
	textClassName,
	diceIconClassName,
}: TDiceIcon) => {
	const accentColorHsl = ThemeStore((s) => s.accentColorHsl);
	const contrastClass = getContrastTextClass(accentColorHsl);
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
						contrastClass,
						textClassName,
					)}
				>
					{diceStep}
				</span>
			)}
			<SvgIcon
				diceStep={diceStep}
				className={twMerge(
					"absolute top-0 left-0 aspect-square w-full fill-variable-dark stroke-0",
					diceIconClassName,
				)}
			/>
		</div>
	);
};

export default DiceIcon;
