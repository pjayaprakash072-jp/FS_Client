import { X } from "lucide-react";
import { createPortal } from "react-dom";

const Modal = ({ children, title, open, close }) => {
  if (!open) return null;

  return createPortal(
    <div className="modal-backdrop" onClick={close}>
        <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            onClick={(e) => e.stopPropagation()}
            >
        <div className="modal-header">
            <div></div>
            <h3>{title}</h3>
            <button
                type="button"
                className="icon-button"
                onClick={close}
                aria-label="Close modal"
            >
            <X size={18} />
            </button>
        </div>

        {children}
        </div>
    </div>,
    document.body,
    );
};

export default Modal;
