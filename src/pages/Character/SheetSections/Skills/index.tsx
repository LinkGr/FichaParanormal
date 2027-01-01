import ScrollableContainer from "@/components/UI/others/ScrollableContainer";
import SkillItem from "@/pages/Character/SheetSections/Skills/SkillItem";
import SectionTitle from "@/pages/Character/Ui/SectionTitle";

const Skills = () => {
	return (
		<section className="flex h-full flex-1 flex-col py-2">
			<div className="flex w-full px-responsive pb-2">
				<SectionTitle sectionTitle="Perícias" />
			</div>
			<ScrollableContainer className="flex flex-1 flex-col gap-2 px-responsive">
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
				<SkillItem skillName="Atletismo" attributeName="Físico" />
			</ScrollableContainer>
		</section>
	);
};

export default Skills;
