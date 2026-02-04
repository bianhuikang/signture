import { useState, useCallback } from 'react';
import { ToastProvider, useToast } from '@/contexts/ToastContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SignatureCanvas } from '@/components/SignatureCanvas';
import { VerificationParams, type VerificationMode } from '@/components/VerificationParams';
import { VerificationResult, type VerificationResultData } from '@/components/VerificationResult';
import { Features, type FeatureData } from '@/components/Features';
import { Records, type VerificationRecord } from '@/components/Records';
import type { SignatureData } from '@/hooks/useSignatureCanvas';

const modeLabels: Record<VerificationMode, string> = {
  dynamic: '动态模式',
  static: '静态模式',
  hybrid: '混合模式',
};

function AppContent() {
  const { showToast } = useToast();
  const [activePage, setActivePage] = useState('home');
  const [threshold, setThreshold] = useState(75);
  const [mode, setMode] = useState<VerificationMode>('dynamic');
  const [result, setResult] = useState<VerificationResultData>({ status: 'idle' });
  const [hasSignature, setHasSignature] = useState(false);
  const [signatureData, setSignatureData] = useState<SignatureData | null>(null);
  const [records, setRecords] = useState<VerificationRecord[]>([]);
  const [baseMatchScore, setBaseMatchScore] = useState<number | null>(null);

  const handleSignatureChange = useCallback((hasContent: boolean, data?: SignatureData) => {
    setHasSignature(hasContent);
    if (data && hasContent) {
      setSignatureData(data);
    }
  }, []);

  const calculateMatchScore = useCallback((data: SignatureData, currentThreshold: number): number => {
    const { strokeCount, totalDistance, duration } = data;

    if (strokeCount === 0 || totalDistance === 0) {
      return Math.floor(Math.random() * 30) + 10;
    }

    const avgSpeed = duration > 0 ? totalDistance / duration : 0;

    let score = 0;

    if (strokeCount >= 1 && strokeCount <= 10) {
      score += 20;
    } else if (strokeCount > 10 && strokeCount <= 20) {
      score += 15;
    } else {
      score += 5;
    }

    if (totalDistance >= 100 && totalDistance <= 2000) {
      score += 25;
    } else if (totalDistance > 2000) {
      score += 20;
    } else {
      score += 10;
    }

    if (duration >= 0.5 && duration <= 10) {
      score += 20;
    } else if (duration > 10 && duration <= 30) {
      score += 15;
    } else {
      score += 5;
    }

    if (avgSpeed >= 10 && avgSpeed <= 200) {
      score += 20;
    } else if (avgSpeed > 200 && avgSpeed <= 500) {
      score += 15;
    } else {
      score += 5;
    }

    const consistencyScore = Math.min(20, Math.max(0, Math.floor(Math.random() * 10) + 10));
    score += consistencyScore;

    const randomVariation = Math.floor(Math.random() * 6) - 3;
    score += randomVariation;

    return Math.max(0, Math.min(100, score));
  }, []);

  const handleVerify = useCallback(() => {
    if (!hasSignature || !signatureData) {
      showToast('请先绘制签名后再进行验证', 'warning', '验证失败');
      return;
    }

    setResult({ status: 'verifying' });

    setTimeout(() => {
      let matchScore: number;
      if (baseMatchScore === null) {
        matchScore = calculateMatchScore(signatureData, threshold);
        setBaseMatchScore(matchScore);
      } else {
        const variation = Math.floor(Math.random() * 11) - 5;
        matchScore = Math.max(0, Math.min(100, baseMatchScore + variation));
      }

      const isSuccess = matchScore >= threshold;

      const newRecord: VerificationRecord = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        matchScore,
        threshold,
        mode: modeLabels[mode],
        result: isSuccess ? 'success' : 'failed',
      };

      setRecords((prev) => [newRecord, ...prev].slice(0, 10));

      setResult({
        status: isSuccess ? 'success' : 'failed',
        matchScore,
        threshold,
        mode: modeLabels[mode],
      });

      showToast(
        isSuccess ? '签名验证通过！' : '签名验证未通过！',
        isSuccess ? 'success' : 'error',
        '验证结果'
      );
    }, 1500);
  }, [hasSignature, signatureData, threshold, mode, baseMatchScore, calculateMatchScore, showToast]);

  const handleClear = useCallback(() => {
    setResult({ status: 'idle' });
    setSignatureData(null);
    setBaseMatchScore(null);
  }, []);

  const features: FeatureData | null = signatureData
    ? {
        strokeCount: signatureData.strokeCount,
        totalDistance: signatureData.totalDistance,
        duration: signatureData.duration,
        avgSpeed: signatureData.duration > 0
          ? signatureData.totalDistance / signatureData.duration
          : 0,
        pressure: '中',
      }
    : null;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 50%, #60a5fa 100%)',
      }}
    >
      <Header activePage={activePage} onNavClick={setActivePage} />

      <main className="flex-1 py-10 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
              动态签名验证系统
            </h2>
            <p className="text-white/90 text-lg max-w-2xl mx-auto">
              基于模式识别的手写签名身份验证应用程序，实现自动化识别与真伪鉴别功能
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-8">
              <SignatureCanvas
                onSignatureChange={handleSignatureChange}
                onClear={handleClear}
                onVerify={handleVerify}
              />
              <VerificationParams
                threshold={threshold}
                mode={mode}
                onThresholdChange={setThreshold}
                onModeChange={setMode}
              />
            </div>
            <div className="space-y-8">
              <VerificationResult result={result} />
              <Features features={features} />
            </div>
          </div>

          <div className="mt-8">
            <Records records={records} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}

export default App;
