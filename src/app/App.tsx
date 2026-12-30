import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router";

import PageContainer from "@/components/PageContainer";
import Character from "@/pages/Character";
import Attributes from "@/pages/Character/SheetSections/Attributes";
import Inventory from "@/pages/Character/SheetSections/Inventory";
import Powers from "@/pages/Character/SheetSections/Powers";
import Profile from "@/pages/Character/SheetSections/Profile";
import Relations from "@/pages/Character/SheetSections/Relations";
import Skills from "@/pages/Character/SheetSections/Skills";
import Home from "@/pages/Home";
import ThemeStore from "@/stores/ThemeStore";

function App() {
	const { theme, themeInitializer } = ThemeStore();

	useEffect(() => {
		themeInitializer();

		const html = document.getElementsByTagName("html")[0];
		html.setAttribute("data-theme", theme);
	}, [themeInitializer, theme]);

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
						<Route path="poderes" element={<Powers />} />
						<Route path="inventario" element={<Inventory />} />
						<Route path="relacoes" element={<Relations />} />
					</Route>
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
