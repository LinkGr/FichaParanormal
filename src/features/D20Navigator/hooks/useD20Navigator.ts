import { useCallback, useMemo } from "react";
import { useLocation } from "react-router";

const useD20Navigator = () => {
	const location = useLocation();

	const getCurrentPage = useCallback(() => {
		const urlEnd = location.pathname.split("/").at(-1);

		return urlEnd;
	}, [location]);

	const currentPage = useMemo(() => getCurrentPage(), [getCurrentPage]);

	return { currentPage };
};

export default useD20Navigator;
