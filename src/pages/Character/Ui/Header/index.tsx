import CharacterName from "@/pages/Character/Ui/Header/CharacterName";

const Header = () => {
	return (
		<header className="flex h-18 items-center border-b border-b-black/15 px-responsive">
			<CharacterName />
		</header>
	);
};

export default Header;
