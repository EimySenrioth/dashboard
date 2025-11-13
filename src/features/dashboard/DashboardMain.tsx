import  { useState } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import DashboardHeader from './DashboardHeader';
import DashboardStats from './DashboardStats';
import DashboardSections from './DashboardSections';

const DashboardMain = () => {
  const [activeItem, setActiveItem] = useState('inicio');

  return (
    <DashboardLayout activeItem={activeItem} setActiveItem={setActiveItem}>
      <DashboardHeader />
      <main className="p-8">
        <DashboardStats />
        <DashboardSections />
      </main>
    </DashboardLayout>
  );
};

export default DashboardMain;
