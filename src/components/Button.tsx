import React from "react";

export type ButtonProps = {
  label: string;
  disabled?: boolean;
  onClick?: () => void;
};

export const Button: React.FC<ButtonProps> = ({ label, disabled, onClick }) => (
  <button
    dir="rtl"
    disabled={disabled}
    onClick={onClick}
    style={{
      padding: "8px 16px",
      borderRadius: 8,
      border: "1px solid #2563eb",
      background: disabled ? "#93c5fd" : "#2563eb",
      color: "#fff",
      cursor: disabled ? "not-allowed" : "pointer",
    }}
  >
    {label}
  </button>
);

export default Button;
