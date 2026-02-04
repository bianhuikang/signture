import { useSignatureCanvas } from '@/hooks/useSignatureCanvas';
import { useToast } from '@/contexts/ToastContext';
import { Button } from './Button';
import { Card } from './Card';

interface SignatureCanvasProps {
  onSignatureChange?: (hasContent: boolean) => void;
  onClear?: () => void;
  onVerify?: () => void;
}

export function SignatureCanvas({ onSignatureChange, onClear, onVerify }: SignatureCanvasProps) {
  const { canvasRef, hasContent, clearCanvas, signatureData } = useSignatureCanvas();
  const { showToast } = useToast();

  const handleClear = () => {
    clearCanvas();
    onSignatureChange?.(false);
    onClear?.();
    showToast('签名已清除', 'success');
  };

  const handleVerify = () => {
    if (!hasContent) {
      showToast('请先绘制签名后再进行验证', 'warning', '验证失败');
      return;
    }
    onSignatureChange?.(true);
    onVerify?.();
  };

  return (
    <Card title="签名输入区域" icon="📝">
      <div className="relative mb-6">
        <canvas
          ref={canvasRef}
          className="w-full h-[300px] border-4 border-dashed border-slate-300 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 cursor-crosshair transition-all duration-300 hover:border-blue-500 hover:bg-gradient-to-br hover:from-white hover:to-slate-50 hover:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]"
        />
        {!hasContent && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-slate-400 text-base font-medium pointer-events-none">
            请在上方绘制您的签名
          </div>
        )}
      </div>
      <div className="flex gap-4 justify-center">
        <Button variant="primary" onClick={handleClear}>
          清除签名
        </Button>
        <Button variant="secondary" onClick={handleVerify}>
          验证签名
        </Button>
      </div>
      <input type="hidden" name="signatureData" value={JSON.stringify(signatureData)} />
    </Card>
  );
}
