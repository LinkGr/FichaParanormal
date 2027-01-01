import DialogButton from "@/components/UI/buttons/DialogButton";
import LabeledIcon from "@/components/UI/others/LabeledIcon";
import D20Navigator from "@/features/D20Navigator";
import useD20Navigator from "@/features/D20Navigator/hooks/useD20Navigator";
import NavigationStore from "@/features/D20Navigator/stores/NavDialogStore";
import { navigatorContent } from "@/features/D20Navigator/utils/navigatorContent";
import ExitButton from "@/pages/Character/Ui/ExitButton";
import OptionsButton from "@/pages/Character/Ui/OptionsButton";

const Footer = () => {
	const isNavOpen = NavigationStore((s) => s.isNavOpen);
	const setNavOpen = NavigationStore((s) => s.setNavOpen);
	const { currentPage } = useD20Navigator();

	if (!currentPage)
		return <footer className="min-h-16 border-t border-t-black/15" />;
	const { Icon, label } = navigatorContent[currentPage];

	return (
		<footer className="grid min-h-16 w-full grid-cols-3 items-center justify-between border-t border-t-black/15 px-6">
			<div>
				<ExitButton />
			</div>
			<div className="justify-self-center">
				<DialogButton
					triggerContent={<LabeledIcon Icon={Icon} label={label} />}
					popupContent={<D20Navigator />}
					isDialogOpen={isNavOpen}
					setDialogOpen={setNavOpen}
				/>
			</div>
			<div className="justify-self-end">
				<OptionsButton />
			</div>
		</footer>
	);
};

export default Footer;
