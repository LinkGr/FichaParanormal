import DiceIcon from "@/features/DiceIcon";

const D20Navigator = () => {
	return (
		<section className="absolute bottom-0 left-1/2 z-2 mb-6 size-60 -translate-x-1/2">
			<div className="relative aspect-square w-full">
				<DiceIcon diceStep={20} containerClassName="w-full" />
			</div>
		</section>
	);
};

export default D20Navigator;
