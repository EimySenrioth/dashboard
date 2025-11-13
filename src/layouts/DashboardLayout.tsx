import React, { ReactNode } from 'react';
import Sidebar from '../components/Sidebar';

interface DashboardLayoutProps {
  activeItem: string;
  setActiveItem: (item: string) => void;
  children: ReactNode;
}

const DashboardLayout = ({ activeItem, setActiveItem, children }: DashboardLayoutProps) => (
  <div className="flex h-screen bg-gray-50">
    <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />
    <div className="flex-1 overflow-auto">{children}</div>
  </div>
);

export default DashboardLayout;
