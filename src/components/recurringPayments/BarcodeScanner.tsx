import React, { useRef, useState } from 'react';
import { AlertTriangle, Loader2, ScanLine } from 'lucide-react';
import { useMountEffect } from '../../hooks/use-mount-effect';
import { useTranslation } from '../../i18n/useTranslation';

interface DetectedBarcode {
  rawValue: string;
}

interface BarcodeDetectorLike {
  detect(source: CanvasImageSource): Promise<DetectedBarcode[]>;
}

interface BarcodeDetectorConstructor {
  new (options?: { formats?: string[] }): BarcodeDetectorLike;
  getSupportedFormats?: () => Promise<string[]>;
}

interface BarcodeScannerProps {
  formats: string[];
  onDetected: (value: string) => void;
}

export const BarcodeScanner: React.FC<BarcodeScannerProps> = ({
  formats,
  onDetected,
}) => {
  const { t } = useTranslation();
  const tr = t.recurringPayments.execution;
  const videoRef = useRef<HTMLVideoElement>(null);
  const onDetectedRef = useRef(onDetected);
  onDetectedRef.current = onDetected;

  const [isStarting, setIsStarting] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useMountEffect(() => {
    let cancelled = false;
    let intervalId: number | undefined;
    let stream: MediaStream | null = null;

    const stop = () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
        intervalId = undefined;
      }
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
        stream = null;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };

    const start = async () => {
      const Detector = (
        window as unknown as {
          BarcodeDetector?: BarcodeDetectorConstructor;
        }
      ).BarcodeDetector;

      if (!Detector) {
        if (!cancelled) {
          setError(tr.cameraUnsupported);
          setIsStarting(false);
        }
        return;
      }

      if (!navigator.mediaDevices?.getUserMedia) {
        if (!cancelled) {
          setError(tr.cameraUnsupported);
          setIsStarting(false);
        }
        return;
      }

      try {
        let requestedFormats = formats;
        if (Detector.getSupportedFormats) {
          try {
            const supported = await Detector.getSupportedFormats();
            requestedFormats = formats.filter((format) =>
              supported.includes(format)
            );
          } catch {
            requestedFormats = formats;
          }
        }

        if (requestedFormats.length === 0) {
          if (!cancelled) {
            setError(tr.cameraUnsupported);
            setIsStarting(false);
          }
          return;
        }

        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false,
        });

        if (cancelled) {
          stop();
          return;
        }

        const video = videoRef.current;
        if (!video) {
          stop();
          return;
        }

        video.srcObject = stream;
        await video.play();

        const detector = new Detector({ formats: requestedFormats });

        if (!cancelled) {
          setIsStarting(false);
          setError(null);
        }

        intervalId = window.setInterval(() => {
          if (cancelled || !video || video.readyState < 2) return;

          void detector
            .detect(video)
            .then((codes) => {
              const value = codes[0]?.rawValue;
              if (cancelled || !value) return;
              if (intervalId !== undefined) {
                window.clearInterval(intervalId);
                intervalId = undefined;
              }
              onDetectedRef.current(value);
            })
            .catch(() => {
              // A frame that cannot be decoded is not a fatal camera error.
            });
        }, 350);
      } catch (cameraError) {
        if (cancelled) return;
        const name =
          cameraError instanceof Error ? cameraError.name : '';
        setError(
          name === 'NotAllowedError' || name === 'PermissionDeniedError'
            ? tr.cameraPermission
            : tr.cameraFallback
        );
        setIsStarting(false);
        stop();
      }
    };

    void start();

    return () => {
      cancelled = true;
      stop();
    };
  });

  const showError = Boolean(error);
  const showStarting = isStarting && !showError;

  return (
    <div className="space-y-2">
      <div
        className={`relative w-full overflow-hidden rounded-2xl border flex items-center justify-center ${
          showStarting || showError
            ? 'min-h-[240px] bg-slate-50 dark:bg-slate-800/50 border-slate-200/80 dark:border-slate-700/80'
            : 'aspect-video bg-slate-950 border-slate-900'
        }`}
      >
        <video
          ref={videoRef}
          className={
            showError
              ? 'hidden'
              : showStarting
                ? 'absolute inset-0 h-full w-full object-cover opacity-0'
                : 'h-full w-full object-cover'
          }
          autoPlay
          muted
          playsInline
        />

        {showStarting && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/50 text-[#462371] dark:text-purple-300 flex items-center justify-center">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {tr.cameraStarting}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {tr.cameraInstruction}
              </p>
            </div>
          </div>
        )}

        {showError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-1 max-w-md">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {tr.cameraUnavailableTitle}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {error}
              </p>
            </div>
          </div>
        )}

        {!showStarting && !showError && (
          <ScanLine className="pointer-events-none absolute w-32 h-32 text-white/50" />
        )}
      </div>

      {!showError && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
          {tr.cameraInstruction}
        </p>
      )}
    </div>
  );
};
