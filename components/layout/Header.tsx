
import React from 'react';
import { Menu } from '../icons';

interface HeaderProps {
  pageTitle: string;
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ pageTitle, onToggleSidebar }) => {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-900 border-b dark:border-gray-700">
      <div className="flex items-center">
        <button onClick={onToggleSidebar} className="text-gray-500 focus:outline-none lg:hidden">
          <Menu className="h-6 w-6" />
        </button>
        <h1 className="text-2xl font-semibold text-gray-700 dark:text-gray-200 ml-4">{pageTitle}</h1>
      </div>
      
      <div className="flex items-center">
         {/* Top menu items from screenshot can go here */}
      </div>
    </header>
  );
};

export default Header;
