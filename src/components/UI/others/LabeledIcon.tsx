import type { ElementType } from "react";
import { twMerge } from "tailwind-merge";

interface TLabeledIcon {
	Icon: ElementType;
	label: string;
	className: string;
}

const LabeledIcon = ({ Icon, label, className }: TLabeledIcon) => {
	return (
		<div
			className={twMerge(
				"flex w-fit flex-col items-center justify-center gap-1",
				className,
			)}
		>
			<Icon size={"1.4rem"} />
			<p className={twMerge("text-description font-semibold")}>{label}</p>
		</div>
	);
};

export default LabeledIcon;
