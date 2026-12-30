import DialogButton from "@/components/UI/buttons/DialogButton";
import LabeledIcon from "@/components/UI/others/LabeledIcon";
import D20Navigator from "@/features/D20Navigator";
import useD20Navigator from "@/features/D20Navigator/hooks/useD20Navigator";
import { navigatorContent } from "@/features/D20Navigator/utils/navigatorContent";

const Footer = () => {
	const { currentPage } = useD20Navigator();
	const { Icon, label } = navigatorContent[currentPage!];

	return (
		<footer className="flex min-h-16 w-full items-center justify-center border-t border-t-black/15">
			<DialogButton
				triggerContent={<LabeledIcon Icon={Icon} label={label} />}
				popupContent={<D20Navigator />}
			/>
		</footer>
	);
};

export default Footer;
