import DiceIcon from "@/features/DiceIcon";
import type { TDiceSteps } from "@/features/DiceIcon/types/DiceSteps";
import ThemeStore from "@/stores/ThemeStore";
import getContrastTextClass from "@/utils/color/getContrastTextClass";
import { twMerge } from "tailwind-merge";

type TSkillItem = {
	skillName: string;
	skillDiceStep?: TDiceSteps;
	attributeName: string;
	attributeDiceStep?: TDiceSteps;
};

const SkillItem = ({
	skillName,
	skillDiceStep,
	attributeName,
	attributeDiceStep,
}: TSkillItem) => {
	const accentColorHsl = ThemeStore((s) => s.accentColorHsl);
	const contrastClass = getContrastTextClass(accentColorHsl);

	return (
		<li className="grid h-fit w-full grid-cols-[2fr_1fr_1fr] items-stretch">
			<div
				className={twMerge(
					"flex items-center justify-center rounded bg-variable p-1",
					contrastClass,
				)}
			>
				<span className="text-body">{skillName}</span>
			</div>
			<div className="flex items-center justify-between px-2">
				<DiceIcon showNumber size="md" diceStep={skillDiceStep} />
				<span className="text-body font-semibold text-foreground">
					+
				</span>
				<DiceIcon showNumber size="md" diceStep={attributeDiceStep} />
			</div>
			<div className="flex items-center justify-center rounded bg-variable p-1">
				<span className={twMerge("text-body", contrastClass)}>
					{attributeName}
				</span>
			</div>
		</li>
	);
};

export default SkillItem;
