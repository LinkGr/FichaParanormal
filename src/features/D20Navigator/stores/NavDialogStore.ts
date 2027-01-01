import { create } from "zustand";

export type HSLColor = { h: number; s: number; l: number };

type TNavDialogStore = {
	isNavOpen: boolean;
	setNavOpen: (open: boolean) => void;
};

const NavDialogStore = create<TNavDialogStore>((set) => ({
	isNavOpen: false,
	setNavOpen: (open: boolean) => set({ isNavOpen: open }),
}));

export default NavDialogStore;
