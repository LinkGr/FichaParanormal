import { LuUserRoundCog } from "react-icons/lu";

import LabeledIcon from "@/components/UI/others/LabeledIcon";

const OptionsButton = () => {
	return (
		<button className="w-fit">
			<LabeledIcon Icon={LuUserRoundCog} label={"Opções"} />
		</button>
	);
};

export default OptionsButton;
