import DialogButton from "@/components/buttons/DialogButton";
import D20Navigator from "@/features/D20Navigator";

const Footer = () => {
	return (
		<footer className="flex min-h-14 w-full items-center justify-center border-t border-t-black/15">
			<DialogButton
				triggerContent={<button>Teste</button>}
				popupContent={<D20Navigator />}
			/>
		</footer>
	);
};

export default Footer;
