import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { X, Camera } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScan: (decodedText: string) => void;
}

export function QRScannerModal({ isOpen, onClose, onScan }: QRScannerModalProps) {
  const [hasCameras, setHasCameras] = useState(true);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const regionId = "qr-reader-home";

  useEffect(() => {
    let isStarting = false;

    const stopScannerSafely = async () => {
      if (scannerRef.current) {
        try {
          while (isStarting) {
            await new Promise((r) => setTimeout(r, 100));
          }
          // state 2 is SCANNING
          if (scannerRef.current.getState() === 2) {
            await scannerRef.current.stop();
          }
        } catch (e) {
          // ignore
        } finally {
          try {
            scannerRef.current?.clear();
          } catch (e) {}
          scannerRef.current = null;
        }
      }
    };

    if (!isOpen) {
      stopScannerSafely();
      return;
    }

    const startScanning = async () => {
      try {
        const cameras = await Html5Qrcode.getCameras();
        if (cameras && cameras.length > 0) {
          const scanner = new Html5Qrcode(regionId);
          scannerRef.current = scanner;
          
          isStarting = true;
          await scanner.start(
            { facingMode: "environment" },
            {
              fps: 10,
              qrbox: { width: 250, height: 250 },
              aspectRatio: 1,
            },
            (decodedText) => {
              stopScannerSafely().then(() => {
                try {
                  const url = new URL(decodedText);
                  const joinParam = url.searchParams.get("join");
                  if (joinParam) {
                    onScan(joinParam);
                  } else {
                    onScan(decodedText);
                  }
                } catch {
                  onScan(decodedText);
                }
              });
            },
            () => {}
          );
          isStarting = false;
        } else {
          setHasCameras(false);
          toast.error("No se encontraron cámaras");
        }
      } catch (err: any) {
        isStarting = false;
        setHasCameras(false);
        toast.error("Error al acceder a la cámara: " + err.message);
      }
    };

    const timeout = setTimeout(() => {
      startScanning();
    }, 100);

    return () => {
      clearTimeout(timeout);
      stopScannerSafely();
    };
  }, [isOpen, onScan]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-[400px] bg-[#14141C] border border-[#2A2A38] rounded-[32px] overflow-hidden flex flex-col items-center relative shadow-[0_16px_64px_rgba(0,0,0,0.8)]"
          >
            <div className="w-full h-[64px] flex items-center justify-between px-6 border-b border-[#2A2A38]/50 bg-[#1E1E2A]/50">
              <span className="text-[#F0F0F5] font-bold text-[16px] flex items-center gap-2">
                <Camera size={18} className="text-[#39FF6E]" />
                Escanear Código QR
              </span>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-[#2A2A38] text-[#8888AA] hover:text-[#F0F0F5] transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="w-full aspect-square relative bg-black flex items-center justify-center overflow-hidden">
              {!hasCameras && (
                <div className="text-[#8888AA] text-[14px] text-center px-6">
                  No pudimos acceder a tu cámara. Revisa los permisos de tu navegador.
                </div>
              )}
              {/* El contenedor donde html5-qrcode inyectará el video */}
              <div 
                id={regionId} 
                className="w-full h-full [&>video]:object-cover [&>video]:w-full [&>video]:h-full border-none outline-none" 
              />
            </div>

            <div className="w-full p-6 text-center bg-[#1E1E2A]/30">
              <p className="text-[#8888AA] text-[14px]">
                Apunta la cámara al código QR de la pantalla de invitación
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
