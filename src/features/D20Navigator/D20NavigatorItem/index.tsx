import type { ElementType } from "react";
import { NavLink, type NavLinkProps } from "react-router";
import { twMerge, type ClassNameValue } from "tailwind-merge";

import LabeledIcon from "@/components/UI/others/LabeledIcon";
import NavigationStore from "@/stores/NavigationStore";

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
	const closeNavigation = NavigationStore((state) => state.closeNavigation);
	return (
		<NavLink
			onClick={closeNavigation}
			className={twMerge(
				`absolute flex size-20 flex-col items-center justify-center gap-1 rounded-[3000px] bg-foreground-muted`,
				className as ClassNameValue,
			)}
			{...props}
		>
			<LabeledIcon Icon={Icon} label={label} />
		</NavLink>
	);
};

export default D20NavigatorItem;
