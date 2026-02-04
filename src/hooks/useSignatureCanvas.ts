import { useRef, useState, useCallback, useEffect } from 'react';

export interface Point {
  x: number;
  y: number;
  timestamp: number;
}

export interface SignatureData {
  points: Point[];
  strokeCount: number;
  totalDistance: number;
  duration: number;
}

export interface UseSignatureCanvasReturn {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  isDrawing: boolean;
  hasContent: boolean;
  signatureData: SignatureData;
  clearCanvas: () => void;
  getSignatureImage: () => string | null;
}

export function useSignatureCanvas(): UseSignatureCanvasReturn {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasContent, setHasContent] = useState(false);
  
  const pointsRef = useRef<Point[]>([]);
  const currentStrokeRef = useRef<Point[]>([]);
  const strokeCountRef = useRef(0);
  const totalDistanceRef = useRef(0);
  const startTimeRef = useRef<number | null>(null);
  const lastPointRef = useRef<Point | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const pendingPointRef = useRef<Point | null>(null);

  const getPixelRatio = useCallback(() => {
    return window.devicePixelRatio || 1;
  }, []);

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const ratio = getPixelRatio();

    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;

    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    ctx.scale(ratio, ratio);
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#1a202c';
  }, [getPixelRatio]);

  const drawPoint = useCallback((point: Point) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const lastPoint = lastPointRef.current;
    
    if (lastPoint) {
      ctx.beginPath();
      ctx.moveTo(lastPoint.x, lastPoint.y);
      ctx.lineTo(point.x, point.y);
      ctx.stroke();
    }

    lastPointRef.current = point;
  }, []);

  const renderLoop = useCallback(() => {
    if (pendingPointRef.current) {
      drawPoint(pendingPointRef.current);
      pendingPointRef.current = null;
    }
    animationFrameRef.current = requestAnimationFrame(renderLoop);
  }, [drawPoint]);

  const getCoordinates = useCallback((e: MouseEvent | TouchEvent): Point | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    let clientX: number;
    let clientY: number;

    if ('touches' in e) {
      if (e.touches.length === 0) return null;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
      timestamp: Date.now(),
    };
  }, []);

  const startDrawing = useCallback((e: MouseEvent | TouchEvent) => {
    const coords = getCoordinates(e);
    if (!coords) return;

    isDrawingRef.current = true;
    setIsDrawing(true);
    setHasContent(true);

    if (!startTimeRef.current) {
      startTimeRef.current = Date.now();
    }

    strokeCountRef.current++;
    currentStrokeRef.current = [coords];
    lastPointRef.current = coords;
    pointsRef.current.push(coords);

    if (!animationFrameRef.current) {
      animationFrameRef.current = requestAnimationFrame(renderLoop);
    }
  }, [getCoordinates, renderLoop]);

  const draw = useCallback((e: MouseEvent | TouchEvent) => {
    if (!isDrawingRef.current) return;

    const coords = getCoordinates(e);
    if (!coords) return;

    const lastPoint = lastPointRef.current;
    if (lastPoint) {
      const dx = coords.x - lastPoint.x;
      const dy = coords.y - lastPoint.y;
      totalDistanceRef.current += Math.sqrt(dx * dx + dy * dy);
    }

    currentStrokeRef.current.push(coords);
    pointsRef.current.push(coords);
    pendingPointRef.current = coords;
  }, [isDrawing, getCoordinates]);

  const stopDrawing = useCallback(() => {
    if (!isDrawingRef.current) return;

    isDrawingRef.current = false;
    setIsDrawing(false);
    lastPointRef.current = null;
    currentStrokeRef.current = [];

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }, [isDrawing]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    setHasContent(false);
    pointsRef.current = [];
    currentStrokeRef.current = [];
    strokeCountRef.current = 0;
    totalDistanceRef.current = 0;
    startTimeRef.current = null;
    lastPointRef.current = null;
  }, [getPixelRatio]);

  const getSignatureImage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return canvas.toDataURL('image/png');
  }, []);

  const signatureData: SignatureData = {
    get points() { return pointsRef.current; },
    get strokeCount() { return strokeCountRef.current; },
    get totalDistance() { return totalDistanceRef.current; },
    get duration() {
      return startTimeRef.current ? (Date.now() - startTimeRef.current) / 1000 : 0;
    },
  };

  useEffect(() => {
    setupCanvas();

    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas || !hasContent) {
        setupCanvas();
        return;
      }
      
      const imageData = canvas.toDataURL();
      setupCanvas();
      
      const img = new window.Image();
      img.onload = () => {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width / getPixelRatio(), canvas.height / getPixelRatio());
        }
      };
      img.src = imageData;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setupCanvas, hasContent, getPixelRatio]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);

    const handleTouchStart = (e: TouchEvent) => { e.preventDefault(); startDrawing(e); };
    const handleTouchMove = (e: TouchEvent) => { e.preventDefault(); draw(e); };
    const handleTouchEnd = (e: TouchEvent) => { e.preventDefault(); stopDrawing(); };

    canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleTouchEnd, { passive: false });

    return () => {
      canvas.removeEventListener('mousedown', startDrawing);
      canvas.removeEventListener('mousemove', draw);
      canvas.removeEventListener('mouseup', stopDrawing);
      canvas.removeEventListener('mouseout', stopDrawing);
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
    };
  }, [startDrawing, draw, stopDrawing]);

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return {
    canvasRef,
    isDrawing,
    hasContent,
    signatureData,
    clearCanvas,
    getSignatureImage,
  };
}
