import { useParams } from "react-router";

const Character = () => {
	const { characterID } = useParams();

	return <main>Teste</main>;
};

export default Character;
