import React from 'react';
import type { VerificationResult as VerificationResultType, VerificationMode } from '@/types';

interface VerificationResultProps {
  result: VerificationResultType | null;
  isVerifying: boolean;
  mode: VerificationMode;
  threshold: number;
}

const modeTextMap: Record<VerificationMode, string> = {
  dynamic: '动态模式',
  static: '静态模式',
  hybrid: '混合模式',
};

export const VerificationResult: React.FC<VerificationResultProps> = ({
  result,
  isVerifying,
  mode,
  threshold,
}) => {
  if (isVerifying) {
    return (
      <div className="min-h-[180px] flex items-center justify-center border-[3px] border-dashed border-slate-300 rounded-2xl p-6 bg-gradient-to-br from-slate-50 to-slate-100">
        <span className="text-slate-400 text-lg font-medium">正在验证中...</span>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-[180px] flex items-center justify-center border-[3px] border-dashed border-slate-300 rounded-2xl p-6 bg-gradient-to-br from-slate-50 to-slate-100">
        <span className="text-slate-400 text-lg font-medium">等待验证...</span>
      </div>
    );
  }

  const isSuccess = result.success;

  return (
    <div
      className={`
        text-center p-9 rounded-2xl animate-fade-in-scale w-full
        ${isSuccess
          ? 'bg-gradient-to-br from-emerald-100 to-emerald-200 border-[3px] border-emerald-500 shadow-[0_8px_24px_rgba(16,185,129,0.2)]'
          : 'bg-gradient-to-br from-red-100 to-red-200 border-[3px] border-red-500 shadow-[0_8px_24px_rgba(239,68,68,0.2)]'
        }
      `}
    >
      <div className="text-6xl mb-4 animate-bounce">
        {isSuccess ? '✅' : '❌'}
      </div>
      <div className={`text-2xl font-bold mb-3 ${isSuccess ? 'text-emerald-700' : 'text-red-700'}`}>
        {result.message}
      </div>
      <div className="text-lg text-slate-600 font-semibold">
        匹配度: {result.score}% (阈值: {threshold}%)
      </div>
      <div className="text-lg text-slate-600 font-semibold mt-2">
        验证模式: {modeTextMap[mode]}
      </div>
    </div>
  );
};

export default VerificationResult;
