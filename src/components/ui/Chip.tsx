import React from "react";

export interface ChipProps {
  children: React.ReactNode;
  className?: string;
}

const Chip: React.FC<ChipProps> = ({ children, className }) => {
  return (
    <div
      className={`inline-block rounded-full bg-accent/20 px-3 py-1 text-sm font-semibold text-accent ${className}`}
    >
      {children}
    </div>
  );
};

export { Chip };