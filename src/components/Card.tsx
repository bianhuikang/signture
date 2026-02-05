import React from 'react';

interface CardProps {
  title: string;
  icon: string;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ title, icon, children }) => {
  return (
    <div className="
      bg-white backdrop-blur-md
      rounded-[20px]
      shadow-[0_8px_32px_rgba(0,0,0,0.1)]
      p-[30px]
      transition-all duration-300
      border border-white/50
      hover:-translate-y-1 hover:shadow-[0_12px_48px_rgba(0,0,0,0.15)]
    ">
      <h3 className="text-[1.4rem] font-bold text-slate-900 mb-6 flex items-center gap-3">
        <span className="text-[1.6rem] drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)]">{icon}</span>
        {title}
      </h3>
      {children}
    </div>
  );
};

export default Card;
