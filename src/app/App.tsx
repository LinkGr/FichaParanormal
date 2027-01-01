import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router";

import PageContainer from "@/components/UI/others/PageContainer";
import Character from "@/pages/Character";
import Attributes from "@/pages/Character/SheetSections/Attributes";
import Items from "@/pages/Character/SheetSections/Items";
import Powers from "@/pages/Character/SheetSections/Powers";
import Profile from "@/pages/Character/SheetSections/Profile";
import Relations from "@/pages/Character/SheetSections/Relations";
import Skills from "@/pages/Character/SheetSections/Skills";
import Home from "@/pages/Home";
import ThemeStore from "@/stores/ThemeStore";

function App() {
	const theme = ThemeStore((state) => state.theme);
	const { h, s, l } = ThemeStore((state) => state.accentColorHsl);

	useEffect(() => {
		document.documentElement.setAttribute("data-theme", theme);
	}, [theme]);

	useEffect(() => {
		const root = document.documentElement;
		root.style.setProperty("--h", String(h));
		root.style.setProperty("--s", `${s}%`);
		root.style.setProperty("--l", `${l}%`);
		root.style.setProperty(
			"--variable-fg",
			l >= 50 ? "var(--color-zinc-950)" : "var(--color-zinc-50)",
		);
	}, [h, s, l]);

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
						<Route path="itens" element={<Items />} />
						<Route path="relacoes" element={<Relations />} />
					</Route>
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
