import React from "react";
import "./Buttons.css";

export const PrimaryButton = ({ children, onClick, type = "button", disabled = false, className = "", ...props }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-primary ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const SecondaryButton = ({ children, onClick, type = "button", disabled = false, className = "", ...props }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-secondary ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;
