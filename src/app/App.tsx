import PageContainer from "@/components/PageContainer";
import Character from "@/pages/Character";
import Home from "@/pages/Home";
import { BrowserRouter, Route, Routes } from "react-router";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<PageContainer />}>
					<Route path="" element={<Home />} />
					<Route
						path="personagem/:characterID"
						element={<Character />}
					></Route>
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
