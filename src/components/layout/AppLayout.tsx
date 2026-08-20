import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { MobileNav } from './MobileNav';
import { useAuth } from '../../context/AuthContext';

interface AppLayoutProps {
  currentTab: string;
  onSelectTab: (tabId: string) => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  currentTab,
  onSelectTab,
  title,
  subtitle,
  children
}) => {
  const { activePortal } = useAuth();
  const [collapsed, setCollapsed] = useState<boolean>(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-slate-900 font-sans flex flex-col">
      {/* Desktop Sidebar */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={(tabId) => {
          onSelectTab(tabId);
          setMobileDrawerOpen(false);
        }}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
      />

      {/* Main Content Area Offset for Sidebar */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          collapsed ? 'md:ml-20' : 'md:ml-64'
        }`}
      >
        {/* Header */}
        <Header
          title={title}
          subtitle={subtitle}
          onOpenMobileMenu={() => setMobileDrawerOpen(true)}
        />

        {/* Page Main View */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto pb-24 md:pb-12">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Nav (User Portal) */}
      {activePortal === 'USER' && (
        <MobileNav currentTab={currentTab} onSelectTab={onSelectTab} />
      )}
    </div>
  );
};
