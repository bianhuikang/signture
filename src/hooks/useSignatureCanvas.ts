import { useCallback, useRef, useState, useEffect } from 'react';
import type { Point, Stroke, SignatureFeatures } from '@/types';

interface UseSignatureCanvasOptions {
  onStrokeStart?: () => void;
  onStrokeEnd?: () => void;
  onFeaturesChange?: (features: SignatureFeatures) => void;
}

export function useSignatureCanvas(options: UseSignatureCanvasOptions = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const isDrawingRef = useRef(false);
  const strokesRef = useRef<Stroke[]>([]);
  const currentStrokeRef = useRef<Point[]>([]);
  const startTimeRef = useRef<number | null>(null);
  const lastPointRef = useRef<Point | null>(null);
  const totalDistanceRef = useRef(0);
  const resizeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const [features, setFeatures] = useState<SignatureFeatures>({
    strokeSpeed: 0,
    strokePressure: 0,
    strokeOrder: 0,
    signDuration: 0,
  });

  // Initialize canvas with high-DPI support
  const initCanvas = useCallback((preserveDrawing = false) => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // Save current drawing if needed
    let savedImage: ImageData | null = null;
    if (preserveDrawing && ctxRef.current) {
      try {
        savedImage = ctxRef.current.getImageData(0, 0, canvas.width, canvas.height);
      } catch {
        // Ignore errors
      }
    }

    const ctx = canvas.getContext('2d', {
      alpha: false,
      desynchronized: true,
    });
    if (!ctx) return;

    ctxRef.current = ctx;

    // Get device pixel ratio for high-DPI displays
    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();

    // Set actual canvas size (scaled for high-DPI)
    const width = Math.floor(rect.width);
    const height = Math.floor(rect.height);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    // Set display size via CSS
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    // Scale context to match device pixel ratio
    ctx.scale(dpr, dpr);

    // Set drawing styles
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#1a202c';

    // Fill white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // Restore drawing if needed
    if (savedImage) {
      try {
        ctx.putImageData(savedImage, 0, 0);
      } catch {
        // Ignore errors
      }
    }
  }, []);

  // Handle resize with debounce
  useEffect(() => {
    const handleResize = () => {
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
      resizeTimeoutRef.current = setTimeout(() => {
        // Only reinitialize if not currently drawing
        if (!isDrawingRef.current) {
          initCanvas(true);
        }
      }, 250);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, [initCanvas]);

  // Initialize on mount
  useEffect(() => {
    initCanvas();
  }, [initCanvas]);

  const getCoordinates = useCallback((e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>): Point | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    let clientX: number;
    let clientY: number;

    if ('touches' in e) {
      const touch = e.touches[0];
      if (!touch) return null;
      clientX = touch.clientX;
      clientY = touch.clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
      time: Date.now(),
      pressure: 0.5,
    };
  }, []);

  const updateFeatures = useCallback(() => {
    const duration = startTimeRef.current
      ? (Date.now() - startTimeRef.current) / 1000
      : 0;
    const speed = duration > 0 ? totalDistanceRef.current / duration : 0;
    const pressure = currentStrokeRef.current.length > 0
      ? currentStrokeRef.current.reduce((sum, p) => sum + (p.pressure || 0.5), 0) / currentStrokeRef.current.length
      : 0.5;

    const newFeatures: SignatureFeatures = {
      strokeSpeed: Math.round(speed * 10) / 10,
      strokePressure: Math.round(pressure * 100),
      strokeOrder: strokesRef.current.length + (isDrawingRef.current ? 1 : 0),
      signDuration: Math.round(duration * 100) / 100,
    };

    setFeatures(newFeatures);
    options.onFeaturesChange?.(newFeatures);
  }, [options]);

  const drawLine = useCallback((from: Point, to: Point) => {
    const ctx = ctxRef.current;
    if (!ctx) return;

    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  }, []);

  // Draw with interpolation for smooth lines
  const drawSmoothLine = useCallback((from: Point, to: Point) => {
    const ctx = ctxRef.current;
    if (!ctx) return;

    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // If distance is small, just draw a line
    if (distance < 5) {
      drawLine(from, to);
      return;
    }

    // Interpolate points for smooth drawing
    const steps = Math.ceil(distance / 3);
    let prevX = from.x;
    let prevY = from.y;

    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const x = from.x + dx * t;
      const y = from.y + dy * t;

      ctx.beginPath();
      ctx.moveTo(prevX, prevY);
      ctx.lineTo(x, y);
      ctx.stroke();

      prevX = x;
      prevY = y;
    }
  }, [drawLine]);

  const startDrawing = useCallback((e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const coords = getCoordinates(e);
    if (!coords) return;

    isDrawingRef.current = true;
    setIsDrawing(true);

    if (!startTimeRef.current) {
      startTimeRef.current = Date.now();
    }

    currentStrokeRef.current = [coords];
    lastPointRef.current = coords;

    const ctx = ctxRef.current;
    if (ctx) {
      // Draw a dot at the starting point
      ctx.beginPath();
      ctx.arc(coords.x, coords.y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fillStyle = ctx.strokeStyle;
      ctx.fill();
    }

    setHasSignature(true);
    options.onStrokeStart?.();
    updateFeatures();
  }, [getCoordinates, options, updateFeatures]);

  const draw = useCallback((e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    e.preventDefault();

    const coords = getCoordinates(e);
    if (!coords || !lastPointRef.current) return;

    // Calculate distance
    const dx = coords.x - lastPointRef.current.x;
    const dy = coords.y - lastPointRef.current.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Draw even small movements for smooth lines
    if (distance < 0.5) return;

    totalDistanceRef.current += distance;
    currentStrokeRef.current.push(coords);

    // Use smooth line drawing
    drawSmoothLine(lastPointRef.current, coords);

    lastPointRef.current = coords;
    updateFeatures();
  }, [getCoordinates, drawSmoothLine, updateFeatures]);

  const stopDrawing = useCallback(() => {
    if (!isDrawingRef.current) return;

    isDrawingRef.current = false;
    setIsDrawing(false);

    if (currentStrokeRef.current.length > 0) {
      strokesRef.current.push({ points: [...currentStrokeRef.current] });
    }
    currentStrokeRef.current = [];
    lastPointRef.current = null;

    options.onStrokeEnd?.();
  }, [options]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, rect.width, rect.height);

    strokesRef.current = [];
    currentStrokeRef.current = [];
    startTimeRef.current = null;
    lastPointRef.current = null;
    totalDistanceRef.current = 0;

    setHasSignature(false);
    setFeatures({
      strokeSpeed: 0,
      strokePressure: 0,
      strokeOrder: 0,
      signDuration: 0,
    });
  }, []);

  const getSignatureData = useCallback((): ImageData | null => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!canvas || !ctx) return null;

    const rect = canvas.getBoundingClientRect();
    return ctx.getImageData(0, 0, rect.width * (window.devicePixelRatio || 1), rect.height * (window.devicePixelRatio || 1));
  }, []);

  const checkHasSignature = useCallback((): boolean => {
    const imageData = getSignatureData();
    if (!imageData) return false;

    const data = imageData.data;
    // Check alpha channel for non-transparent pixels
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] !== 0 && data[i] !== 255) {
        return true;
      }
    }
    return false;
  }, [getSignatureData]);

  return {
    canvasRef,
    containerRef,
    isDrawing,
    hasSignature,
    features,
    startDrawing,
    draw,
    stopDrawing,
    clearCanvas,
    getSignatureData,
    checkHasSignature,
    strokes: strokesRef.current,
  };
}
