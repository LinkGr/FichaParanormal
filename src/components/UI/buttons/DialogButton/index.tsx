import type { ReactElement } from "react";
import { Dialog } from "@base-ui/react";
import { AnimatePresence, motion } from "motion/react";

import NavigationStore from "@/stores/NavigationStore";

type TDialogButton = {
	triggerContent: ReactElement;
	popupContent: ReactElement;
};

const DialogButton = ({ triggerContent, popupContent }: TDialogButton) => {
	const isNavigationOpen = NavigationStore((state) => state.isNavigationOpen);
	const openNavigation = NavigationStore((state) => state.openNavigation);
	const closeNavigation = NavigationStore((state) => state.closeNavigation);

	return (
		<Dialog.Root open={isNavigationOpen} onOpenChange={openNavigation}>
			<Dialog.Trigger>{triggerContent}</Dialog.Trigger>
			<Dialog.Portal key="navigation-dialog-portal" keepMounted>
				<AnimatePresence>
					{isNavigationOpen && (
						<Dialog.Backdrop
							key="navigation-dialog-backdrop"
							onClick={closeNavigation}
							render={
								<motion.div
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.15 }}
								/>
							}
							className="fixed inset-0 h-dvh w-dvw backdrop-blur-sm"
						/>
					)}
					{isNavigationOpen && (
						<Dialog.Popup
							key="navigation-popup"
							className="fixed bottom-10 left-1/2 size-fit -translate-x-1/2"
							render={
								<motion.div
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.15 }}
								/>
							}
						>
							{popupContent}
						</Dialog.Popup>
					)}
				</AnimatePresence>
			</Dialog.Portal>
		</Dialog.Root>
	);
};

export default DialogButton;
