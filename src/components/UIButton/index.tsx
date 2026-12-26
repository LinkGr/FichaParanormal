import { Button, type ButtonProps } from "@base-ui/react";
import { twMerge } from "tailwind-merge";

interface TUIButton extends Omit<ButtonProps, "className"> {
	className: string;
}

const UIButton = ({ className, style, ...props }: TUIButton) => {
	return (
		<Button
			className={twMerge("", className)}
			style={{ ...style }}
			{...props}
		>
			
		</Button>
	);
};

export default UIButton;
