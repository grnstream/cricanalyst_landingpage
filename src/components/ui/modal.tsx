import type { ReactNode } from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { motion } from "framer-motion";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

type ModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // Required: Radix needs a title for the dialog's accessible name, even when
  // the design hides it.
  title: string;
  description?: string;
  // Hides the heading visually while keeping it for screen readers — used when
  // the body supplies its own heading, such as a success state.
  hideHeader?: boolean;
  className?: string;
  children: ReactNode;
};

// Built on the Radix Dialog primitive rather than hand-rolled: focus trapping,
// Escape handling, scroll locking and aria wiring are easy to get subtly wrong.
// Styling is entirely our own, so it needs no shadcn design tokens.
function Modal({
  open,
  onOpenChange,
  title,
  description,
  hideHeader = false,
  className,
  children,
}: ModalProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />

        <DialogPrimitive.Content
          className={cn(
            "fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 focus:outline-none",
            className,
          )}
        >
          {/* Radix unmounts on close, so only the entrance is animated. */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl md:p-8"
          >
            <div className={cn(hideHeader && "sr-only")}>
              <DialogPrimitive.Title className="text-lg font-bold tracking-tight text-black md:text-xl">
                {title}
              </DialogPrimitive.Title>
              {description && (
                <DialogPrimitive.Description className="mt-1.5 text-sm leading-[1.6] text-gray-500">
                  {description}
                </DialogPrimitive.Description>
              )}
            </div>

            <DialogPrimitive.Close
              aria-label="Close"
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B786]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </DialogPrimitive.Close>

            {children}
          </motion.div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export default Modal;
