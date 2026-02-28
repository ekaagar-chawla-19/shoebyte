import { ReactNode } from "react";

interface MobileLayoutProps {
  children: ReactNode;
}

const MobileLayout = ({ children }: MobileLayoutProps) => (
  <div className="min-h-screen max-w-md mx-auto relative overflow-hidden">
    {children}
  </div>
);

export default MobileLayout;
