import type { ElementType } from "react";
import { NavLink, type NavLinkProps } from "react-router";
import { twMerge, type ClassNameValue } from "tailwind-merge";

interface TD20NavigatorItem extends NavLinkProps {
	Icon: ElementType;
	label: string;
}

const D20NavigatorItem = ({
	Icon,
	label,
	className,
	...props
}: TD20NavigatorItem) => {
	return (
		<NavLink
			className={twMerge(
				"absolute flex size-20 flex-col items-center justify-center gap-1 rounded-[3000px] bg-foreground-muted",
				className as ClassNameValue,
			)}
			{...props}
		>
			<Icon size={"1.6rem"} />
			<p className="text-description font-semibold">{label}</p>
		</NavLink>
	);
};

export default D20NavigatorItem;
