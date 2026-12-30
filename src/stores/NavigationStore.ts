import { create } from "zustand";

export type HSLColor = { h: number; s: number; l: number };

type TNavigationStore = {
	isNavigationOpen: boolean;
	openNavigation: () => void;
	closeNavigation: () => void;
	toggleNavigation: () => void;
};

const NavigationStore = create<TNavigationStore>((set) => ({
	isNavigationOpen: false,
	openNavigation: () => set({ isNavigationOpen: true }),
	closeNavigation: () => set({ isNavigationOpen: false }),
	toggleNavigation: () =>
		set((state) => ({ isNavigationOpen: !state.isNavigationOpen })),
}));

export default NavigationStore;
