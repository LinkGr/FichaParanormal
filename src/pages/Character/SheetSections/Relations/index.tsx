import ScrollableContainer from "@/components/UI/others/ScrollableContainer";
import SectionTitle from "@/pages/Character/Ui/SectionTitle";

const Relations = () => {
	return (
		<section className="flex h-full flex-1 flex-col py-2">
			<div className="flex w-full px-responsive pb-2">
				<SectionTitle sectionTitle="Relações" />
			</div>
			<ScrollableContainer className="flex flex-1 flex-col gap-2 px-responsive"></ScrollableContainer>
		</section>
	);
};

export default Relations;
