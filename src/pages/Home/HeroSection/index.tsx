import { NavLink } from "react-router";
import { v7 as uuidv7 } from "uuid";

import UiButton from "@/components/buttons/UiButton";

const HeroSection = () => {
	return (
		<section className="flex flex-col items-center gap-6">
			<section className="flex flex-col items-center gap-2">
				<h1 className="font-newsreader! max-w-[clamp(22.5rem,7.5rem+37.5vw,37.5rem)] text-center text-h1 text-foreground">
					Seu facilitador de fichas para Ordem 2
				</h1>
				<p className="max-w-[clamp(20rem,18.75rem+3.125vw,21.25rem)] text-center text-body text-foreground-muted">
					Ferramenta independente e não oficial para gerenciamento de
					ficha.
				</p>
			</section>
			<section className="grid-row-2 grid w-full max-w-100 justify-center gap-2 md:grid-cols-2 md:grid-rows-none">
				<NavLink
					to={`personagem/${uuidv7()}/perfil`}
					className="w-full"
				>
					<UiButton className="w-full">Novo Personagem</UiButton>
				</NavLink>
				<NavLink to="" className="w-full">
					<UiButton className="w-full">Personagens Salvos</UiButton>
				</NavLink>
			</section>
		</section>
	);
};

export default HeroSection;
