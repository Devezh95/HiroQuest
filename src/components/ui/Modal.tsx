// components/ui/Modal.tsx
import { forwardRef, useEffect } from "react";
import wheelStyles from "../wheel/WheelOfFortune.module.css";

export interface ModalProps extends React.HTMLAttributes<HTMLDivElement> {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export const Modal = forwardRef<HTMLDivElement, ModalProps>(
  ({ isOpen, onClose, children, ...props }, ref) => {
    useEffect(() => {
      if (!isOpen) return;

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        }
      };

      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";

      return () => {
        document.removeEventListener("keydown", handleEscape);
        document.body.style.overflow = "";
      };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
      <div className={wheelStyles.modalRoot} {...props}>
        <button
          type="button"
          className={wheelStyles.modalBackdrop}
          onClick={onClose}
          aria-label="Закрыть"
        />
        <div ref={ref} className={wheelStyles.modalPanel} role="dialog" aria-modal="true">
          <button
            type="button"
            className={wheelStyles.modalClose}
            onClick={onClose}
            aria-label="Закрыть модальное окно"
          >
            ×
          </button>
          {children}
        </div>
      </div>
    );
  }
);

Modal.displayName = "Modal";
