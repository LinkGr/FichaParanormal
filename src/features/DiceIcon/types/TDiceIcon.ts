import type { TDiceSteps } from "@/features/DiceIcon/types/DiceSteps";

export type TDiceIcon = {
	diceStep?: TDiceSteps;
	showNumber?: boolean;
	size?: "sm" | "md" | "lg" | "xl";
	containerClassName?: string;
	textClassName?: string;
	diceIconClassName?: string;
};
