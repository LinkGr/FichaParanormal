import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

interface TProfile extends ComponentProps<"span"> {
	label: string;
}

const Profile = ({ label, className }: TProfile) => {
	return (
		<span
			className={twMerge(
				"flex w-full justify-center rounded-md bg-variable-dark py-2.5 font-newsreader text-description trim-cap font-medium uppercase",
				className,
			)}
		>
			{label}
		</span>
	);
};

export default Profile;
