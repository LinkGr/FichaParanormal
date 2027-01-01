import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

import SectionTitle from "@/pages/Character/Ui/SectionTitle";

interface TTextArea extends ComponentProps<"textarea"> {
	label: string;
}

const TextArea = ({ label, id, className }: TTextArea) => {
	return (
		<label htmlFor={id} className="flex flex-col gap-2">
			<SectionTitle sectionTitle={label} textClassName="text-body" />
			<textarea
				id={id}
				className={twMerge(
					"min-h-20 w-full rounded-md border border-disabled px-4 py-1",
					className,
				)}
			/>
		</label>
	);
};

export default TextArea;
