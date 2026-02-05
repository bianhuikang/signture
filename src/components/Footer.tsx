import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white/95 backdrop-blur-md text-slate-500 py-6 text-center mt-[60px] shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="max-w-[1200px] mx-auto px-5">
        <p className="text-slate-500 font-medium">© 2025 动态签名验证系统 | 基于模式识别技术</p>
      </div>
    </footer>
  );
};

export default Footer;
