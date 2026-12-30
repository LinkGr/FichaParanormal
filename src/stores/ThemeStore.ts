import { create } from "zustand";

export type HSLColor = { h: number; s: number; l: number };

type TThemeStore = {
	theme: "dark" | "light";
	switchTheme: () => void;
	themeInitializer: () => void;
	accentColorHsl: HSLColor;
	setAccentColor: (hsl: HSLColor) => void;
};

const ThemeStore = create<TThemeStore>((set, get) => ({
	theme: "light",
	switchTheme: () => {
		const newTheme: "light" | "dark" =
			get().theme === "light" ? "dark" : "light";

		localStorage.setItem("theme", newTheme);

		set({ theme: newTheme });
	},
	themeInitializer: () => {
		const theme = localStorage.getItem("theme");

		switch (theme) {
			case "light":
				set({ theme: "light" });
				break;

			case "dark":
				set({ theme: "dark" });
				break;

			default:
				localStorage.setItem("theme", "light");
				break;
		}
	},
	accentColorHsl: { h: 139, s: 31, l: 30.8 },
	setAccentColor: (hsl) => set(() => ({ accentColorHsl: hsl })),
}));

export default ThemeStore;
