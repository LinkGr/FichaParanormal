import { tv } from "tailwind-variants";

export const diceContainerVariants = tv({
	base: "relative flex items-center justify-center drop-shadow-sm drop-shadow-zinc-950/50",
	variants: {
		size: {
			sm: "size-6",
			md: "size-8",
			lg: "size-10",
			xl: "size-12",
		},
	},
	defaultVariants: {
		size: "sm",
	},
});

export const diceTextVariants = tv({
	base: "absolute z-2 -translate-1/2 trim-cap font-bold text-variable-foreground! transition-colors",
	variants: {
		size: {
			sm: "text-description",
			md: "text-body",
			lg: "text-h3",
			xl: "text-h2",
		},
	},
	defaultVariants: {
		size: "sm",
	},
});
