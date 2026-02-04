import { ReactNode } from 'react';

interface CardProps {
  title: string;
  icon: string;
  children: ReactNode;
  className?: string;
}

export function Card({ title, icon, children, className = '' }: CardProps) {
  return (
    <div
      className={`bg-white/98 backdrop-blur-md rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300 border border-white/50 p-8 ${className}`}
    >
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
        <span className="text-2xl drop-shadow-md">{icon}</span>
        {title}
      </h3>
      {children}
    </div>
  );
}
