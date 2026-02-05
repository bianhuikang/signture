import { useEffect, forwardRef, useImperativeHandle } from 'react';
import { useSignatureCanvas } from '@/hooks/useSignatureCanvas';
import type { SignatureFeatures } from '@/types';

export interface SignatureCanvasRef {
  clearCanvas: () => void;
}

interface SignatureCanvasProps {
  onFeaturesChange?: (features: SignatureFeatures) => void;
}

export const SignatureCanvas = forwardRef<SignatureCanvasRef, SignatureCanvasProps>(
  ({ onFeaturesChange }, ref) => {
    const {
      canvasRef,
      containerRef,
      isDrawing,
      hasSignature,
      startDrawing,
      draw,
      stopDrawing,
      clearCanvas,
      features,
    } = useSignatureCanvas({
      onFeaturesChange,
    });

    useImperativeHandle(ref, () => ({
      clearCanvas,
    }));

    useEffect(() => {
      onFeaturesChange?.(features);
    }, [features, onFeaturesChange]);

    // Listen for clear event from parent
    useEffect(() => {
      const handleClear = () => {
        clearCanvas();
      };
      window.addEventListener('clearSignature', handleClear);
      return () => window.removeEventListener('clearSignature', handleClear);
    }, [clearCanvas]);

    return (
      <div className="w-full">
        <div
          ref={containerRef}
          className="relative w-full h-[300px] rounded-2xl overflow-hidden"
        >
          <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className={`
              w-full h-full cursor-crosshair
              border-[3px] border-dashed border-slate-300
              rounded-2xl
              bg-gradient-to-br from-slate-50 to-slate-100
              transition-all duration-300
              hover:border-blue-500
              hover:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]
              ${isDrawing ? 'border-blue-500' : ''}
            `}
          />
          {!hasSignature && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <span className="text-slate-400 text-lg font-medium">
                请在上方绘制您的签名
              </span>
            </div>
          )}
        </div>
      </div>
    );
  }
);

SignatureCanvas.displayName = 'SignatureCanvas';

export default SignatureCanvas;
