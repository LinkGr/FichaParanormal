import type { ElementType } from "react";
import {
	LuActivity,
	LuBackpack,
	LuClipboardList,
	LuHeartHandshake,
	LuIdCard,
	LuZap,
} from "react-icons/lu";

export const navigatorContent: Record<
	string,
	{
		Icon: ElementType;
		label: string;
		to: string;
	}
> = {
	dossie: {
		Icon: LuIdCard,
		label: "Dossiê",
		to: "dossie",
	},
	atributos: {
		Icon: LuActivity,
		label: "Atributos",

		to: "atributos",
	},
	pericias: {
		Icon: LuClipboardList,
		label: "Perícias",

		to: "pericias",
	},
	poderes: {
		Icon: LuZap,
		label: "Poderes",

		to: "poderes",
	},
	itens: {
		Icon: LuBackpack,
		label: "Itens",

		to: "itens",
	},
	relacoes: {
		Icon: LuHeartHandshake,
		label: "Relações",

		to: "relacoes",
	},
};
