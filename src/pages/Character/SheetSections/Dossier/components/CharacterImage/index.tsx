const CharacterImage = () => {
	const src =
		"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLF90pCvV0Z3Ejxtq0mpQdEvrK5sT5n393i6K9pcx7-yd-39F0IG_WeX7Xj--yUVvCfNko6FjILnPJ335wayOnoJsFhJ_zRCmXH7b1dIc&s=10";
	const alt = "Imagem do personagem";
	return (
		<img
			src={src}
			alt={alt}
			className="block aspect-square! w-full rounded-md border border-disabled object-cover"
		/>
	);
};

export default CharacterImage;
