import React, { useState } from 'react';
import { useToast } from '@/hooks/useToast';
import { ToastContainer } from './Toast';

type Page = 'home' | 'management' | 'settings';

export const Header: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('home');
  const { toasts, showToast, removeToast } = useToast();

  const handleNavClick = (e: React.MouseEvent, page: Page) => {
    e.preventDefault();

    if (page !== 'home') {
      const pageNames: Record<string, string> = {
        management: '签名管理',
        settings: '系统设置',
      };
      showToast(`"${pageNames[page]}"功能正在开发中，敬请期待！`, 'info', '功能提示');
      return;
    }

    setActivePage(page);
  };

  const navItems: { page: Page; label: string }[] = [
    { page: 'home', label: '首页' },
    { page: 'management', label: '签名管理' },
    { page: 'settings', label: '系统设置' },
  ];

  return (
    <>
      <header className="bg-white/95 backdrop-blur-md text-slate-900 py-5 shadow-[0_4px_20px_rgba(0,0,0,0.08)] sticky top-0 z-[100]">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="flex justify-between items-center">
            <h1 className="text-[1.8rem] font-bold flex items-center gap-2.5 bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
              <span className="text-[2rem] drop-shadow-[0_2px_4px_rgba(59,130,246,0.3)]">✍️</span>
              签名验证系统
            </h1>
            <nav className="flex gap-2.5">
              {navItems.map((item) => (
                <a
                  key={item.page}
                  href="#"
                  onClick={(e) => handleNavClick(e, item.page)}
                  className={`
                    text-slate-600 font-medium py-2.5 px-[18px] rounded-xl
                    transition-all duration-300 relative
                    hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-700 hover:text-white hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(59,130,246,0.3)]
                    ${activePage === item.page
                      ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-[0_4px_12px_rgba(59,130,246,0.3)]'
                      : ''
                    }
                  `}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
};

export default Header;
