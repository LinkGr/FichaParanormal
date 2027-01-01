import { LuDoorOpen } from "react-icons/lu";
import { NavLink } from "react-router";

import LabeledIcon from "@/components/UI/others/LabeledIcon";

const ExitButton = () => {
	return (
		<NavLink to="../" className="w-fit">
			<LabeledIcon Icon={LuDoorOpen} label={"Sair"} />
		</NavLink>
	);
};

export default ExitButton;
