import {
	LuIdCard,
	LuActivity,
	LuClipboardList,
	LuZap,
	LuBackpack,
	LuHeartHandshake,
} from "react-icons/lu";
import type { ElementType } from "react";

export const navigatorContent: Record<
	string,
	{
		Icon: ElementType;
		label: string;
		to: string;
	}
> = {
	perfil: {
		Icon: LuIdCard,
		label: "Perfil",
		to: "perfil",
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
	habilidades: {
		Icon: LuZap,
		label: "Poderes",
		to: "poderes",
	},
	inventario: {
		Icon: LuBackpack,
		label: "Inventário",
		to: "inventario",
	},
	relacoes: {
		Icon: LuHeartHandshake,
		label: "Relações",
		to: "relacoes",
	},
};
