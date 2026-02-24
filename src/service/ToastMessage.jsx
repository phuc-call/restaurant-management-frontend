import React, { useEffect } from "react";
import { Alert } from "react-bootstrap";

const ToastMessage = ({
  show,
  message,
  variant = "danger",
  onClose,
  duration = 3000,
}) => {
  useEffect(() => {
    if (!show) return;

    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [show, duration, onClose]);

  if (!show) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 9999,
        minWidth: "320px",
      }}
    >
      <Alert
        variant={variant}
        className="shadow-lg rounded-4 mb-0"
        dismissible
        onClose={onClose}
      >
        {message}
      </Alert>
    </div>
  );
};

export default ToastMessage;
