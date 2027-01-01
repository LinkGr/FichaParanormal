import { useNavigate } from "react-router";
import { v7 as uuidv7 } from "uuid";

import UiButton from "@/components/UI/buttons/UiButton";

const HeroSection = () => {
	const navigate = useNavigate();

	const handleNewCharacter = () => {
		navigate(`personagem/${uuidv7()}/perfil`);
	};

	const handleSavedCharacters = () => {
		//navigate(`personagens_salvos`);
	};

	return (
		<section className="flex flex-col items-center gap-6">
			<div className="flex flex-col items-center gap-2">
				<h1 className="max-w-[clamp(22.5rem,7.5rem+37.5vw,37.5rem)] text-center font-newsreader text-h1 text-foreground">
					Seu facilitador de fichas para Ordem 2
				</h1>
				<p className="max-w-[clamp(20rem,18.75rem+3.125vw,21.25rem)] text-center text-body text-foreground-muted">
					Ferramenta independente e não oficial para gerenciamento de
					ficha.
				</p>
			</div>
			<div className="grid w-full max-w-fit grid-cols-1 justify-center gap-2 md:grid-cols-2">
				<UiButton className="w-full" onClick={handleNewCharacter}>
					Novo Personagem
				</UiButton>
				<UiButton className="w-full" onClick={handleSavedCharacters}>
					Personagens Salvos
				</UiButton>
			</div>
		</section>
	);
};

export default HeroSection;
