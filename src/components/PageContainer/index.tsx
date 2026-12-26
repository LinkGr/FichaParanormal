import type { ComponentProps } from "react";
import { Outlet } from "react-router";
import { twMerge } from "tailwind-merge";

const PageContainer = ({
	className,
	...props
}: Omit<ComponentProps<"main">, "children">) => {
	return (
		<main
			className={twMerge("relative flex h-dvh w-dvw flex-col", className)}
			{...props}
		>
			<Outlet />
		</main>
	);
};

export default PageContainer;
