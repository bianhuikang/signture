import { Card } from './Card';

export interface VerificationResultData {
  status: 'idle' | 'verifying' | 'success' | 'failed';
  matchScore?: number;
  threshold?: number;
  mode?: string;
}

interface VerificationResultProps {
  result: VerificationResultData;
}

export function VerificationResult({ result }: VerificationResultProps) {
  const renderContent = () => {
    switch (result.status) {
      case 'idle':
        return (
          <div className="text-slate-400 text-base font-medium">
            等待验证...
          </div>
        );
      case 'verifying':
        return (
          <div className="text-slate-400 text-base font-medium">
            正在验证中...
          </div>
        );
      case 'success':
        return (
          <div className="text-center py-9 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-200 border-4 border-emerald-500 shadow-lg shadow-emerald-500/20 animate-fade-in-scale w-full">
            <div className="text-5xl mb-4 animate-bounce-custom">✅</div>
            <div className="text-2xl font-bold text-emerald-700 mb-3">
              签名验证通过！
            </div>
            <div className="text-lg text-slate-600 font-semibold">
              匹配度: {result.matchScore}% (阈值: {result.threshold}%)
            </div>
            <div className="text-lg text-slate-600 font-semibold">
              验证模式: {result.mode}
            </div>
          </div>
        );
      case 'failed':
        return (
          <div className="text-center py-9 rounded-xl bg-gradient-to-br from-red-100 to-red-200 border-4 border-red-500 shadow-lg shadow-red-500/20 animate-fade-in-scale w-full">
            <div className="text-5xl mb-4 animate-bounce-custom">❌</div>
            <div className="text-2xl font-bold text-red-700 mb-3">
              签名验证未通过！
            </div>
            <div className="text-lg text-slate-600 font-semibold">
              匹配度: {result.matchScore}% (阈值: {result.threshold}%)
            </div>
            <div className="text-lg text-slate-600 font-semibold">
              验证模式: {result.mode}
            </div>
          </div>
        );
    }
  };

  return (
    <Card title="验证结果" icon="📊">
      <div className="min-h-[180px] flex justify-center items-center border-4 border-dashed border-slate-300 rounded-xl p-6 bg-gradient-to-br from-slate-50 to-slate-100">
        {renderContent()}
      </div>
    </Card>
  );
}
