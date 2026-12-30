import { twMerge } from "tailwind-merge";

import D20NavigatorItem from "@/features/D20Navigator/D20NavigatorItem";
import { navigatorContent } from "@/features/D20Navigator/utils/navigatorContent";
import DiceIcon from "@/features/DiceIcon";

const positionList = [
	"-top-8 left-1/2 -translate-x-1/2",
	"bottom-4/7 -right-5 ",
	"bottom-1/9 -right-5 ",
	"-bottom-7 left-1/2 -translate-x-1/2",
	"bottom-1/9 -left-5",
	"bottom-4/7 -left-5",
];

const D20Navigator = () => {
	return (
		<section className="absolute bottom-0 left-1/2 z-2 size-60 -translate-x-1/2">
			<section className="relative aspect-square size-60 w-full">
				<div className="relative z-2 size-60">
					{Object.entries(navigatorContent).map(
						([, { Icon, label, to }], i) => (
							<D20NavigatorItem
								Icon={Icon}
								label={label}
								to={to}
								key={"navigation-item-" + label}
								className={twMerge(
									"text-background!",
									positionList[i],
								)}
							/>
						),
					)}
				</div>
				<DiceIcon
					diceStep={20}
					containerClassName="absolute top-0 left-0 w-full"
				/>
			</section>
		</section>
	);
};

export default D20Navigator;
