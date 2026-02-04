interface NavItem {
  id: string;
  label: string;
}

interface HeaderProps {
  activePage?: string;
  onNavClick?: (pageId: string) => void;
}

const navItems: NavItem[] = [
  { id: 'home', label: '首页' },
  { id: 'management', label: '签名管理' },
  { id: 'settings', label: '系统设置' },
];

export function Header({ activePage = 'home', onNavClick }: HeaderProps) {
  return (
    <header className="bg-white/95 backdrop-blur-md text-slate-800 py-5 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold flex items-center gap-3 bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
            <span className="text-3xl drop-shadow-lg">✍️</span>
            签名验证系统
          </h1>
          <nav className="flex gap-3">
            {navItems.map((item) => (
              <a
                key={item.id}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onNavClick?.(item.id);
                }}
                className={`font-medium px-4 py-2.5 rounded-xl transition-all duration-300 ${
                  activePage === item.id
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : 'text-slate-600 hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 hover:text-white hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
