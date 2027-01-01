import { create } from "zustand";
import { persist } from "zustand/middleware";

export type HSLColor = { h: number; s: number; l: number };

type TThemeStore = {
	theme: "dark" | "light";
	switchTheme: () => void;
	accentColorHsl: HSLColor;
	setAccentColor: (hsl: HSLColor) => void;
};

const ThemeStore = create<TThemeStore>()(
	persist(
		(set, get) => ({
			theme: "light",
			switchTheme: () =>
				set({ theme: get().theme === "light" ? "dark" : "light" }),
			accentColorHsl: { h: 290, s: 20, l: 70 },
			setAccentColor: (hsl) => set({ accentColorHsl: hsl }),
		}),
		{
			name: "theme-storage",
			partialize: (state) => ({ theme: state.theme }),
		},
	),
);

export default ThemeStore;
