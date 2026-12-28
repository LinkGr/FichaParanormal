import { Outlet, useParams } from "react-router";

import D20Navigator from "@/features/D20Navigator";
import DiceIcon from "@/features/DiceIcon";
import Footer from "@/pages/Character/Ui/Footer";
import Header from "@/pages/Character/Ui/Header";

const Character = () => {
	const { characterID } = useParams();

	return (
		<main className="relative flex size-full flex-col">
			<Header />
			<section className="flex-1">
				<Outlet />
			</section>
			<Footer />
			<D20Navigator />
		</main>
	);
};

export default Character;
