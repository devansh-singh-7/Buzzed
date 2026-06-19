import React from "react";
import BottomNav from "./BottomNav";

interface AppShellProps {
  children: React.ReactNode;
}

const AppShell: React.FC<AppShellProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-charcoal text-white">
      <main className="pb-16">{children}</main>
      <BottomNav />
    </div>
  );
};

export default AppShell;