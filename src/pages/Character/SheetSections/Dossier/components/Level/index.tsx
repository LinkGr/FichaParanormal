import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

interface TLevel extends ComponentProps<"div"> {
	level: number;
}

const Level = ({ level, className }: TLevel) => {
	return (
		<div
			className={twMerge(
				"flex w-full items-center justify-center gap-1 rounded-md",
				className,
			)}
		>
			<span className="text-description trim-cap font-medium text-foreground uppercase">
				Nível
			</span>
			<div className="flex aspect-square h-full items-center justify-center rounded-4xl bg-variable-dark">
				<span className="font-newsreader text-body trim-cap font-bold text-variable-foreground">
					{level}
				</span>
			</div>
		</div>
	);
};

export default Level;
