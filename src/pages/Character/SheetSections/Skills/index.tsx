import SkillItem from "@/pages/Character/SheetSections/Skills/SkillItem";

const Skills = () => {
	return (
		<section className="flex flex-1 flex-col gap-2 px-responsive">
			<SkillItem skillName="Atletismo" attributeName="Físico" />
			<SkillItem skillName="Atletismo" attributeName="Físico" />
			<SkillItem skillName="Atletismo" attributeName="Físico" />
			<SkillItem skillName="Atletismo" attributeName="Físico" />
		</section>
	);
};

export default Skills;
