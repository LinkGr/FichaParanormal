import { Button, type ButtonProps } from "@base-ui/react";
import { twMerge, type ClassNameValue } from "tailwind-merge";

interface TUiButton extends Omit<ButtonProps, "className"> {
	className?: ClassNameValue;
}

const UiButton = ({ className, ...props }: TUiButton) => {
	return (
		<Button
			className={twMerge(
				"flex items-center justify-center gap-1 rounded bg-foreground px-2 py-1 text-body text-background",
				className,
			)}
			{...props}
		/>
	);
};

export default UiButton;
