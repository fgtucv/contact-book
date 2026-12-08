import { createPortal } from "react-dom";

export const Modal = ({ isOpen, children }) => {
    if (!isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/60 p-4">
            <div className="w-full max-w-sm rounded-md border border-ink bg-white p-5 shadow-xl sm:p-6">
                {children}
            </div>
        </div>,
        document.getElementById("modal")
    );
};
