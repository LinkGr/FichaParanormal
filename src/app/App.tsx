import { BrowserRouter, Route, Routes } from "react-router";

import PageContainer from "@/components/PageContainer";
import Character from "@/pages/Character";
import Attributes from "@/pages/Character/Sections/Attributes";
import Habilities from "@/pages/Character/Sections/Habilities";
import Inventory from "@/pages/Character/Sections/Inventory";
import Profile from "@/pages/Character/Sections/Profile";
import Relations from "@/pages/Character/Sections/Relations";
import Skills from "@/pages/Character/Sections/Skills";
import Home from "@/pages/Home";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<PageContainer />}>
					<Route path="" element={<Home />} />
					<Route
						path="personagem/:characterID"
						element={<Character />}
					>
						<Route path="perfil" element={<Profile />} />
						<Route path="atributos" element={<Attributes />} />
						<Route path="pericias" element={<Skills />} />
						<Route path="habilidades" element={<Habilities />} />
						<Route path="inventario" element={<Inventory />} />
						<Route path="relacoes" element={<Relations />} />
					</Route>
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
