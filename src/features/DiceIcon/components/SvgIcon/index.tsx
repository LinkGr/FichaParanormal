import type { ComponentProps } from "react";

import type { TDiceSteps } from "@/features/DiceIcon/types/DiceSteps";

interface TSvgIcon extends Omit<ComponentProps<"svg">, "aria-label"> {
	diceStep: TDiceSteps;
}

const PATHS = {
	4: "M12 2 L22.5 21 L1.5 21 Z",
	6: "M1.5 1.5 L22.5 1.5 L22.5 22.5 L1.5 22.5 Z",
	8: "M12 1 L23 12 L12 23 L1 12 Z",
	10: "M12 1.5 L22.5 8.5 L22.5 15.5 L12 22.5 L1.5 15.5 L1.5 8.5 Z",
	12: "M12 1 L23 9 L18.8 22.5 L5.2 22.5 L1 9 Z",
	20: "M12 1 L22 6.8 L22 17.2 L12 23 L2 17.2 L2 6.8 Z",
};

const SvgIcon = ({ diceStep, className, ...props }: TSvgIcon) => {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
			aria-label={`d${diceStep}`}
			{...props}
		>
			<path d={PATHS[diceStep]} />
		</svg>
	);
};

export default SvgIcon;
