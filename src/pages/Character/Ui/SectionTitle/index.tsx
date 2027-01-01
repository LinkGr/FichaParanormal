import { twMerge } from "tailwind-merge";

interface TSectionTitle {
	sectionTitle?: string;
	containerClassName?: string;
	textClassName?: string;
}

const SectionTitle = ({
	containerClassName,
	textClassName,
	sectionTitle = "Template",
}: TSectionTitle) => {
	return (
		<div
			className={twMerge(
				"w-40 rounded-md bg-variable py-2 uppercase",
				containerClassName,
			)}
		>
			<h3
				className={twMerge(
					"text-center font-newsreader text-h3 trim-text font-medium",
					textClassName,
				)}
			>
				{sectionTitle}
			</h3>
		</div>
	);
};

export default SectionTitle;
