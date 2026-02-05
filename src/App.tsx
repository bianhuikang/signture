import { useState, useCallback, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/Card';
import { SignatureCanvas } from '@/components/SignatureCanvas';
import { VerificationResult } from '@/components/VerificationResult';
import { FeaturePanel } from '@/components/FeaturePanel';
import { RecordList } from '@/components/RecordList';
import { useToast } from '@/hooks/useToast';
import { useVerification } from '@/hooks/useVerification';
import type { SignatureFeatures, VerificationMode } from '@/types';

const modeOptions: { value: VerificationMode; label: string }[] = [
  { value: 'dynamic', label: '动态模式' },
  { value: 'static', label: '静态模式' },
  { value: 'hybrid', label: '混合模式' },
];

function App() {
  const [threshold, setThreshold] = useState(85);
  const [mode, setMode] = useState<VerificationMode>('dynamic');
  const [features, setFeatures] = useState<SignatureFeatures>({
    strokeSpeed: 0,
    strokePressure: 0,
    strokeOrder: 0,
    signDuration: 0,
  });
  const [hasSignature, setHasSignature] = useState(false);

  const { showToast } = useToast();
  const { isVerifying, result, records, verify, clearResult } = useVerification();

  const handleFeaturesChange = useCallback((newFeatures: SignatureFeatures) => {
    setFeatures(newFeatures);
    setHasSignature(newFeatures.strokeOrder > 0 || newFeatures.signDuration > 0);
  }, []);

  const handleClear = useCallback(() => {
    // Dispatch custom event to trigger canvas clear
    const event = new CustomEvent('clearSignature');
    window.dispatchEvent(event);
    clearResult();
    showToast('签名已清除', 'success');
  }, [clearResult, showToast]);

  const handleVerify = useCallback(async () => {
    if (!hasSignature) {
      showToast('请先绘制签名后再进行验证', 'warning', '验证失败');
      return;
    }

    const verificationResult = await verify(hasSignature, threshold, mode);
    showToast(
      verificationResult.message,
      verificationResult.success ? 'success' : 'error',
      '验证完成'
    );
  }, [hasSignature, threshold, mode, verify, showToast]);

  const handleModeChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const newMode = e.target.value as VerificationMode;
    setMode(newMode);
    const modeLabels: Record<VerificationMode, string> = {
      dynamic: '动态模式',
      static: '静态模式',
      hybrid: '混合模式',
    };
    showToast(`已切换到${modeLabels[newMode]}`, 'info', '模式切换');
  }, [showToast]);

  // Listen for clear event
  useEffect(() => {
    const handleClearEvent = () => {
      setHasSignature(false);
      setFeatures({
        strokeSpeed: 0,
        strokePressure: 0,
        strokeOrder: 0,
        signDuration: 0,
      });
    };

    window.addEventListener('clearSignature', handleClearEvent);
    return () => window.removeEventListener('clearSignature', handleClearEvent);
  }, []);

  // Welcome toast on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      showToast('欢迎使用动态签名验证系统！', 'success', '欢迎');
    }, 500);
    return () => clearTimeout(timer);
  }, [showToast]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-10">
        <div className="max-w-[1200px] mx-auto px-5">
          {/* Intro Section */}
          <div className="text-center mb-10">
            <h2 className="text-[2.5rem] font-extrabold text-white mb-4 drop-shadow-[0_2px_20px_rgba(0,0,0,0.1)] tracking-tight">
              基于模式识别的动态签名验证
            </h2>
            <p className="text-lg text-white/95 max-w-[800px] mx-auto drop-shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
              利用先进的模式识别技术，实现手写签名的自动化识别与真伪鉴别
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
            {/* Left Panel */}
            <div className="flex flex-col gap-6">
              {/* Signature Input Card */}
              <Card title="签名输入区域" icon="📝">
                <SignatureCanvas onFeaturesChange={handleFeaturesChange} />
                <div className="flex gap-4 justify-center mt-6">
                  <button
                    onClick={handleClear}
                    className="
                      relative overflow-hidden
                      px-8 py-3.5 rounded-xl
                      text-base font-semibold
                      bg-gradient-to-r from-blue-500 to-blue-700 text-white
                      shadow-[0_4px_15px_rgba(59,130,246,0.4)]
                      transition-all duration-300
                      hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(59,130,246,0.5)]
                      active:translate-y-[-1px]
                      btn-ripple
                    "
                  >
                    清除签名
                  </button>
                  <button
                    onClick={handleVerify}
                    disabled={isVerifying}
                    className="
                      relative overflow-hidden
                      px-8 py-3.5 rounded-xl
                      text-base font-semibold
                      bg-gradient-to-r from-slate-500 to-slate-600 text-white
                      shadow-[0_4px_15px_rgba(100,116,139,0.3)]
                      transition-all duration-300
                      hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(100,116,139,0.4)]
                      active:translate-y-[-1px]
                      disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0
                      btn-ripple
                    "
                  >
                    {isVerifying ? '验证中...' : '验证签名'}
                  </button>
                </div>
              </Card>

              {/* Settings Card */}
              <Card title="验证参数" icon="⚙️">
                <div className="mb-6">
                  <label htmlFor="threshold" className="block font-semibold text-slate-900 mb-3 text-[15px]">
                    匹配阈值:
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      id="threshold"
                      min={0}
                      max={100}
                      value={threshold}
                      onChange={(e) => setThreshold(Number(e.target.value))}
                      className="
                        flex-1 h-2 rounded-lg
                        bg-gradient-to-r from-slate-200 to-slate-300
                        appearance-none cursor-pointer
                        [&::-webkit-slider-thumb]:appearance-none
                        [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6
                        [&::-webkit-slider-thumb]:rounded-full
                        [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-blue-500 [&::-webkit-slider-thumb]:to-blue-700
                        [&::-webkit-slider-thumb]:shadow-[0_2px_8px_rgba(59,130,246,0.4)]
                        [&::-webkit-slider-thumb]:transition-all
                        [&::-webkit-slider-thumb]:hover:scale-125 [&::-webkit-slider-thumb]:hover:shadow-[0_4px_12px_rgba(59,130,246,0.6)]
                        [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6
                        [&::-moz-range-thumb]:rounded-full
                        [&::-moz-range-thumb]:bg-gradient-to-r [&::-moz-range-thumb]:from-blue-500 [&::-moz-range-thumb]:to-blue-700
                        [&::-moz-range-thumb]:shadow-[0_2px_8px_rgba(59,130,246,0.4)]
                        [&::-moz-range-thumb]:transition-all
                        [&::-moz-range-thumb]:hover:scale-125 [&::-moz-range-thumb]:hover:shadow-[0_4px_12px_rgba(59,130,246,0.6)]
                      "
                    />
                    <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-700 text-lg min-w-[50px]">
                      {threshold}%
                    </span>
                  </div>
                </div>
                <div>
                  <label htmlFor="mode" className="block font-semibold text-slate-900 mb-3 text-[15px]">
                    验证模式:
                  </label>
                  <select
                    id="mode"
                    value={mode}
                    onChange={handleModeChange}
                    className="
                      w-full px-4 py-3
                      border-2 border-slate-200 rounded-xl
                      text-base text-slate-900
                      bg-white cursor-pointer
                      font-medium
                      transition-all duration-300
                      hover:border-blue-500
                      focus:outline-none focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]
                    "
                  >
                    {modeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </Card>
            </div>

            {/* Right Panel */}
            <div className="flex flex-col gap-6">
              {/* Result Card */}
              <Card title="验证结果" icon="📊">
                <VerificationResult
                  result={result}
                  isVerifying={isVerifying}
                  mode={mode}
                  threshold={threshold}
                />
              </Card>

              {/* Features Card */}
              <Card title="识别特征" icon="🔍">
                <FeaturePanel features={features} />
              </Card>

              {/* Records Card */}
              <Card title="最近验证记录" icon="📋">
                <RecordList records={records} />
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
