import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const PageContainer = ({ className, ...props }: ComponentProps<"main">) => {
	return (
		<main
			className={twMerge("flex h-dvh w-dvw flex-col", className)}
			{...props}
		/>
	);
};

export default PageContainer;
