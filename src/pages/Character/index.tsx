import { Outlet } from "react-router";

//import D20Navigator from "@/features/D20Navigator";
import Footer from "@/pages/Character/Ui/Footer";
import Header from "@/pages/Character/Ui/Header";

const Character = () => {
	//const { characterID } = useParams();

	return (
		<section className="relative flex size-full flex-col">
			<Header />
			<section className="flex min-h-0 flex-1 flex-col">
				<Outlet />
			</section>
			<Footer />
		</section>
	);
};

export default Character;
