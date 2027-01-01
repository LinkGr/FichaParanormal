import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

interface TOcupation extends ComponentProps<"div"> {
	label: string;
}

const Ocupation = ({ label, className }: TOcupation) => {
	return (
		<div
			className={twMerge(
				"flex w-full items-center justify-center gap-1 rounded-md",
				className,
			)}
		>
			<div className="size-1.5 rounded-xl bg-variable" />
			<span className="text-description trim-cap font-medium text-foreground uppercase">
				{label}
			</span>
			<div className="size-1.5 rounded-xl bg-variable" />
		</div>
	);
};

export default Ocupation;
