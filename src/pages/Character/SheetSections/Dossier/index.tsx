import ScrollableContainer from "@/components/UI/others/ScrollableContainer";
import CharacterImage from "@/pages/Character/SheetSections/Dossier/components/CharacterImage";
import Level from "@/pages/Character/SheetSections/Dossier/components/Level";
import Ocupation from "@/pages/Character/SheetSections/Dossier/components/Ocupation";
import Profile from "@/pages/Character/SheetSections/Dossier/components/Profile";
import TextArea from "@/pages/Character/SheetSections/Dossier/components/TextArea";
import SectionTitle from "@/pages/Character/Ui/SectionTitle";

const Dossier = () => {
	return (
		<section className="flex h-full flex-1 flex-col gap-4 min-h-0 py-2">
			<div className="flex w-full px-responsive">
				<SectionTitle sectionTitle="Dossiê" />
			</div>
			<ScrollableContainer className="flex flex-1 flex-col gap-4 px-responsive">
				<div className="grid w-full grid-cols-[2fr_3fr_2fr] gap-1">
					<Profile className="justify-self-start" label="analista" />
					<Ocupation
						className="justify-self-center"
						label="adestrador"
					/>
					<Level className="justify-self-end" level={3} />
				</div>
				<CharacterImage />
				<TextArea label="Aparência" />
				<TextArea label="Biografia" />
				<TextArea label="Anotações" />
			</ScrollableContainer>
		</section>
	);
};

export default Dossier;
