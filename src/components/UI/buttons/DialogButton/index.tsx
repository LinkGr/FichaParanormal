import type { ReactElement } from "react";
import { Dialog } from "@base-ui/react";
import { AnimatePresence, motion } from "motion/react";

type TDialogButton = {
	triggerContent: ReactElement;
	popupContent: ReactElement;
	isDialogOpen: boolean;
	setDialogOpen(open: boolean): void;
};

const DialogButton = ({
	triggerContent,
	popupContent,
	isDialogOpen,
	setDialogOpen,
}: TDialogButton) => {
	return (
		<Dialog.Root open={isDialogOpen} onOpenChange={setDialogOpen}>
			<Dialog.Trigger>{triggerContent}</Dialog.Trigger>
			<Dialog.Portal key="navigation-dialog-portal" keepMounted>
				<AnimatePresence>
					{isDialogOpen && (
						<>
							<Dialog.Backdrop
								key="navigation-dialog-backdrop"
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

							<Dialog.Popup
								key="navigation-popup"
								render={
									<motion.div
										initial={{ opacity: 0 }}
										animate={{ opacity: 1 }}
										exit={{ opacity: 0 }}
										transition={{ duration: 0.15 }}
									/>
								}
								className="fixed bottom-10 left-1/2 size-fit -translate-x-1/2"
							>
								{popupContent}
							</Dialog.Popup>
						</>
					)}
				</AnimatePresence>
			</Dialog.Portal>
		</Dialog.Root>
	);
};

export default DialogButton;
