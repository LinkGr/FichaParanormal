import { BrowserRouter, Route, Routes } from "react-router";

import PageContainer from "@/components/PageContainer";
import Character from "@/pages/Character";
import Attributes from "@/pages/Character/SheetSections/Attributes";
import Habilities from "@/pages/Character/SheetSections/Habilities";
import Inventory from "@/pages/Character/SheetSections/Inventory";
import Profile from "@/pages/Character/SheetSections/Profile";
import Relations from "@/pages/Character/SheetSections/Relations";
import Skills from "@/pages/Character/SheetSections/Skills";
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
