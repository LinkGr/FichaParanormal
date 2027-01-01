import { twMerge, type ClassNameValue } from "tailwind-merge";

import D20NavigatorItem from "@/features/D20Navigator/D20NavigatorItem";
import { navigatorContent } from "@/features/D20Navigator/utils/navigatorContent";
import DiceIcon from "@/features/DiceIcon";

const BUTTON_POSITIONS: Record<string, ClassNameValue> = {
	dossie: "-top-8 left-1/2 -translate-x-1/2",
	atributos: "bottom-4/7 -right-5",
	pericias: "bottom-1/9 -right-5",
	poderes: "-bottom-7 left-1/2 -translate-x-1/2",
	itens: "bottom-1/9 -left-5",
	relacoes: "bottom-4/7 -left-5",
};

const D20Navigator = () => {
	const navItems = Object.entries(navigatorContent).map(
		([id, { Icon, label, to }]) => (
			<D20NavigatorItem
				key={id}
				Icon={Icon}
				label={label}
				to={to}
				className={twMerge("text-background", BUTTON_POSITIONS[id])}
			/>
		),
	);

	return (
		<nav className="absolute bottom-0 left-1/2 z-2 size-60 -translate-x-1/2">
			<DiceIcon
				diceStep={20}
				containerClassName="pointer-events-none absolute top-0 left-0 w-full"
			/>
			{navItems}
		</nav>
	);
};

export default D20Navigator;
