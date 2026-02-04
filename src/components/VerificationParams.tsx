import { Card } from './Card';
import { useToast } from '@/contexts/ToastContext';

export type VerificationMode = 'dynamic' | 'static' | 'hybrid';

interface VerificationParamsProps {
  threshold: number;
  mode: VerificationMode;
  onThresholdChange: (value: number) => void;
  onModeChange: (value: VerificationMode) => void;
}

const modeLabels: Record<VerificationMode, string> = {
  dynamic: '动态模式',
  static: '静态模式',
  hybrid: '混合模式',
};

export function VerificationParams({
  threshold,
  mode,
  onThresholdChange,
  onModeChange,
}: VerificationParamsProps) {
  const { showToast } = useToast();

  const handleModeChange = (newMode: VerificationMode) => {
    onModeChange(newMode);
    showToast(`已切换到${modeLabels[newMode]}`, 'info', '模式切换');
  };

  return (
    <Card title="验证参数" icon="⚙️">
      <div className="mb-6">
        <label className="block font-semibold text-slate-800 mb-3 text-base">
          匹配阈值:
        </label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="0"
            max="100"
            value={threshold}
            onChange={(e) => onThresholdChange(Number(e.target.value))}
            className="flex-1 h-2 rounded-md bg-gradient-to-r from-slate-200 to-slate-300 appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-blue-500 [&::-webkit-slider-thumb]:to-blue-600 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-blue-500/40 [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:hover:scale-110 [&::-webkit-slider-thumb]:hover:shadow-xl [&::-webkit-slider-thumb]:hover:shadow-blue-500/60 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-gradient-to-r [&::-moz-range-thumb]:from-blue-500 [&::-moz-range-thumb]:to-blue-600 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:shadow-lg [&::-moz-range-thumb]:shadow-blue-500/40 [&::-moz-range-thumb]:transition-all [&::-moz-range-thumb]:hover:scale-110"
          />
          <span className="font-bold text-lg bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
            {threshold}%
          </span>
        </div>
      </div>
      <div>
        <label className="block font-semibold text-slate-800 mb-3 text-base">
          验证模式:
        </label>
        <select
          value={mode}
          onChange={(e) => handleModeChange(e.target.value as VerificationMode)}
          className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base text-slate-800 bg-white cursor-pointer transition-all font-medium hover:border-blue-500 focus:outline-none focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]"
        >
          {Object.entries(modeLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </Card>
  );
}
