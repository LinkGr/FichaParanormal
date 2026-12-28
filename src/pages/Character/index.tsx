import { Outlet, useParams } from "react-router";

import Footer from "@/pages/Character/Ui/Footer";
import Header from "@/pages/Character/Ui/Header";

const Character = () => {
	const { characterID } = useParams();

	return (
		<main className="flex size-full flex-col">
			<Header />
			<section className="flex-1">
				<Outlet />
			</section>
			<Footer />
		</main>
	);
};

export default Character;
