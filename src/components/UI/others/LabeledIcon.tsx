import type { ElementType } from "react";

interface TLabeledIcon {
	Icon: ElementType;
	label: string;
}

const LabeledIcon = ({ Icon, label }: TLabeledIcon) => {
	return (
		<div className="flex w-fit flex-col items-center justify-center gap-1">
			<Icon size={"1.6rem"} />
			<p className="text-description font-semibold">{label}</p>
		</div>
	);
};

export default LabeledIcon;
