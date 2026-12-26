import Character from "@/pages/Character";
import Home from "@/pages/Home";
import { BrowserRouter, Route, Routes } from "react-router";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="" element={<Home />} />
				<Route path="character" element={<Character />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
