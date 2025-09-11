import React, { useEffect, useState, useRef } from "react";
import type { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [translateY, setTranslateY] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEsc);
    } else {
      document.body.style.overflow = "unset";
      setTranslateY(0);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartY(e.clientY - translateY);
  };

  const onMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    let newTranslateY = e.clientY - startY;
    // Limit vertical dragging within viewport
    const maxTranslate = window.innerHeight / 2;
    if (newTranslateY > maxTranslate) newTranslateY = maxTranslate;
    if (newTranslateY < -maxTranslate) newTranslateY = -maxTranslate;
    setTranslateY(newTranslateY);
  };

  const onMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
    } else {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [isDragging]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-white/40 backdrop-blur-sm"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
      tabIndex={-1}
    >
      <div
        ref={modalRef}
        className="bg-white rounded-xl shadow-xl max-w-3xl w-full p-6 relative transform transition-all duration-300 ease-in-out max-h-[80vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
        style={{ transform: `translateY(${translateY}px) scale(1)` }}
      >
        {title && (
          <div
            className="flex justify-between items-center mb-4 cursor-move select-none"
            onMouseDown={onMouseDown}
          >
            <h3 className="text-lg font-semibold">{title}</h3>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              &#x2715;
            </button>
          </div>
        )}
        <div>{children}</div>
      </div>


    </div>
  );
};

export default Modal;
