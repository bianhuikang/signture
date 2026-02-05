import { useState, useCallback } from 'react';
import type { VerificationResult, VerificationMode, VerificationRecord } from '@/types';

export function useVerification() {
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [records, setRecords] = useState<VerificationRecord[]>([
    { id: '1', time: '2025-12-23 14:30', success: true },
    { id: '2', time: '2025-12-23 14:25', success: false },
    { id: '3', time: '2025-12-23 14:20', success: true },
  ]);

  const verify = useCallback(async (
    hasSignature: boolean,
    threshold: number,
    _mode: VerificationMode
  ): Promise<VerificationResult> => {
    if (!hasSignature) {
      const errorResult: VerificationResult = {
        success: false,
        score: 0,
        message: '请先绘制签名后再进行验证',
      };
      setResult(errorResult);
      return errorResult;
    }

    setIsVerifying(true);
    setResult(null);

    // Simulate verification delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Simulate verification result
    const matchScore = Math.floor(Math.random() * 25 + 70);
    const success = matchScore >= threshold;

    const verificationResult: VerificationResult = {
      success,
      score: matchScore,
      message: success ? '签名验证通过！' : '签名验证未通过！',
    };

    setResult(verificationResult);
    setIsVerifying(false);

    // Add to records
    const now = new Date();
    const timeString = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    setRecords((prev) => [
      { id: Math.random().toString(36).substring(2, 9), time: timeString, success },
      ...prev.slice(0, 4),
    ]);

    return verificationResult;
  }, []);

  const clearResult = useCallback(() => {
    setResult(null);
  }, []);

  return {
    isVerifying,
    result,
    records,
    verify,
    clearResult,
  };
}
