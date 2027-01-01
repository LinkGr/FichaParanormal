import DiceIcon from "@/features/DiceIcon";
import type { TDiceSteps } from "@/features/DiceIcon/types/DiceSteps";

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
	return (
		<li className="grid h-fit w-full grid-cols-[2fr_1fr_1fr] items-stretch">
			<div className="flex items-center justify-center rounded-md bg-variable-dark p-1 transition-colors">
				<span className="text-body text-variable-foreground transition-colors">
					{skillName}
				</span>
			</div>
			<div className="flex items-center justify-between px-2">
				<DiceIcon showNumber size="md" diceStep={skillDiceStep} />
				<span className="text-body font-semibold text-foreground">
					+
				</span>
				<DiceIcon showNumber size="md" diceStep={attributeDiceStep} />
			</div>
			<div className="flex items-center justify-center rounded-md bg-variable-dark p-1 transition-colors">
				<span className="text-body text-variable-foreground transition-colors">
					{attributeName}
				</span>
			</div>
		</li>
	);
};

export default SkillItem;
