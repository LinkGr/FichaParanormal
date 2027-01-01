import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const ScrollableContainer = ({
	className,
	...props
}: ComponentProps<"section">) => {
	return (
		<section
			className={twMerge(
				"scrollbar-hsl mr-1 max-h-full min-h-0 overflow-x-hidden overflow-y-scroll pr-1 transition-colors",
				className,
			)}
			{...props}
		/>
	);
};

export default ScrollableContainer;
