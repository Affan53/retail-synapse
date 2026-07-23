import React, { useEffect, useRef, useState } from 'react';

export default function BarcodeScanner({ onScan, onClose, label = 'Scan barcode or QR code' }) {
  const videoRef    = useRef(null);
  const streamRef   = useRef(null);
  const rafRef      = useRef(null);
  const scannedRef  = useRef(false);
  const mountedRef  = useRef(true);

  const [status, setStatus] = useState('Starting camera...');
  const [error,  setError]  = useState('');
  const [found,  setFound]  = useState(false);

  useEffect(() => {
    mountedRef.current = true;
    startCamera();
    return () => {
      mountedRef.current = false;
      stopAll();
    };
  }, []);

  /* ── stop everything ───────────────────────────────────────── */
  const stopAll = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  /* ── start camera ──────────────────────────────────────────── */
  const startCamera = async () => {
    if (!mountedRef.current) return;
    setError('');
    setFound(false);
    scannedRef.current = false;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
      });

      if (!mountedRef.current) {
        stream.getTracks().forEach(t => t.stop());
        return;
      }

      streamRef.current = stream;

      const video = videoRef.current;
      if (!video) return;

      video.srcObject = stream;

      // Wait for video to be ready before calling play()
      video.onloadedmetadata = async () => {
        if (!mountedRef.current) return;
        try {
          await video.play();
          if (!mountedRef.current) return;
          setStatus('Point camera at barcode or QR code');
          startDetection();
        } catch (playErr) {
          if (!mountedRef.current) return;
          // Ignore AbortError - happens when component unmounts during play()
          if (playErr.name === 'AbortError') return;
          setError('Could not start video: ' + playErr.message);
        }
      };
    } catch (err) {
      if (!mountedRef.current) return;
      if (err.name === 'NotAllowedError') {
        setError('Camera access denied.\n\nClick the camera icon in the browser address bar, allow camera access, then click Try Again.');
      } else if (err.name === 'NotFoundError') {
        setError('No camera found on this device.');
      } else if (err.name === 'NotReadableError') {
        setError('Camera is in use by another app. Close other apps using the camera and try again.');
      } else {
        setError('Camera error: ' + err.message);
      }
    }
  };

  /* ── detection loop ────────────────────────────────────────── */
  const startDetection = () => {
    if ('BarcodeDetector' in window) {
      // Native API - best option (Chrome 88+, Edge, Android WebView)
      try {
        const detector = new window.BarcodeDetector({
          formats: ['qr_code', 'code_128', 'code_39', 'ean_13', 'ean_8', 'upc_a', 'upc_e', 'data_matrix', 'aztec', 'pdf417'],
        });
        const detect = async () => {
          if (!mountedRef.current || scannedRef.current) return;
          const video = videoRef.current;
          if (!video || video.readyState < 2) {
            rafRef.current = requestAnimationFrame(detect);
            return;
          }
          try {
            const barcodes = await detector.detect(video);
            if (barcodes.length > 0 && !scannedRef.current) {
              scannedRef.current = true;
              setFound(true);
              setStatus('Scanned!');
              stopAll();
              setTimeout(() => { if (mountedRef.current) onScan(barcodes[0].rawValue); }, 500);
              return;
            }
          } catch (_) {}
          rafRef.current = requestAnimationFrame(detect);
        };
        rafRef.current = requestAnimationFrame(detect);
      } catch (_) {
        startHtml5Fallback();
      }
    } else {
      startHtml5Fallback();
    }
  };

  /* ── html5-qrcode fallback ─────────────────────────────────── */
  const startHtml5Fallback = async () => {
    // Stop the native stream first - html5-qrcode will open its own
    stopAll();
    if (!mountedRef.current) return;

    try {
      const { Html5Qrcode } = await import('html5-qrcode');
      if (!mountedRef.current) return;

      const scanner = new Html5Qrcode('rs-scanner-fb');

      const cameras = await Html5Qrcode.getCameras();
      if (!cameras || cameras.length === 0) {
        if (mountedRef.current) setError('No camera found on this device.');
        return;
      }

      const cam = cameras.find(c => /back|rear|environment/i.test(c.label)) || cameras[0];
      if (!mountedRef.current) return;

      setStatus('Point camera at barcode or QR code');

      await scanner.start(
        cam.id,
        { fps: 10, qrbox: { width: 220, height: 220 } },
        (decoded) => {
          if (scannedRef.current) return;
          scannedRef.current = true;
          scanner.stop().catch(() => {});
          if (mountedRef.current) {
            setFound(true);
            setStatus('Scanned!');
            setTimeout(() => { if (mountedRef.current) onScan(decoded); }, 500);
          }
        },
        () => {} // ignore per-frame errors
      );
    } catch (e) {
      if (mountedRef.current) setError('Could not start scanner: ' + e.message);
    }
  };

  const handleClose = () => { stopAll(); onClose(); };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'rgba(0,0,0,0.92)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1rem',
    }}>
      <div style={{
        background: '#0f0f1a',
        border: '1px solid rgba(99,102,241,0.5)',
        borderRadius: 20, padding: '1.5rem',
        width: '100%', maxWidth: 360,
        boxShadow: '0 0 60px rgba(99,102,241,0.3)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 700, color: '#fff' }}>
              📷 {label}
            </div>
            <div style={{ fontSize: 12, color: found ? '#10b981' : 'rgba(255,255,255,0.45)', marginTop: 2 }}>
              {status}
            </div>
          </div>
          <button onClick={handleClose} style={{
            background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%',
            width: 36, height: 36, color: '#fff', cursor: 'pointer', fontSize: 20,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>×</button>
        </div>

        {error ? (
          /* Error state */
          <div style={{ padding: '1rem 0', textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: '1rem' }}>📷</div>
            <div style={{
              color: '#ef4444', fontSize: 13, lineHeight: 1.7,
              marginBottom: '1.25rem', whiteSpace: 'pre-line',
            }}>{error}</div>
            <button onClick={startCamera} style={{
              padding: '9px 24px',
              background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
              border: 'none', borderRadius: 10, color: '#fff', cursor: 'pointer', fontSize: 14,
            }}>Try Again</button>
          </div>
        ) : (
          /* Camera view */
          <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', background: '#000', lineHeight: 0 }}>

            {/* Native BarcodeDetector video element */}
            <video
              ref={videoRef}
              style={{ width: '100%', display: 'block', borderRadius: 14 }}
              playsInline muted
            />

            {/* Corner markers overlay */}
            {!found && (
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                pointerEvents: 'none',
              }}>
                <div style={{ width: 200, height: 200, position: 'relative' }}>
                  {[
                    { top: 0,    left: 0,    borderTop: '3px solid #6366f1', borderLeft:  '3px solid #6366f1' },
                    { top: 0,    right: 0,   borderTop: '3px solid #6366f1', borderRight: '3px solid #6366f1' },
                    { bottom: 0, left: 0,    borderBottom: '3px solid #6366f1', borderLeft:  '3px solid #6366f1' },
                    { bottom: 0, right: 0,   borderBottom: '3px solid #6366f1', borderRight: '3px solid #6366f1' },
                  ].map((s, i) => (
                    <div key={i} style={{ position: 'absolute', width: 24, height: 24, ...s }} />
                  ))}
                </div>
              </div>
            )}

            {/* Success overlay */}
            {found && (
              <div style={{
                position: 'absolute', inset: 0,
                background: 'rgba(16,185,129,0.35)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: 14,
              }}>
                <div style={{ fontSize: 56 }}>✅</div>
              </div>
            )}

            {/* html5-qrcode fallback mount point — hidden visually, scanner renders here */}
            <div id="rs-scanner-fb" style={{ position: 'absolute', top: 0, left: 0, width: '100%' }} />
          </div>
        )}

        {!error && !found && (
          <div style={{ marginTop: '0.75rem', fontSize: 12, color: 'rgba(255,255,255,0.35)', textAlign: 'center' }}>
            Keep steady · Good lighting helps
          </div>
        )}

        <button onClick={handleClose} style={{
          width: '100%', marginTop: '1rem', padding: '10px',
          background: 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 10, color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontSize: 14,
        }}>Cancel</button>
      </div>

      {/* Hide ALL html5-qrcode built-in UI */}
      <style>{`
        #rs-scanner-fb > *:not(video) { display: none !important; }
        #rs-scanner-fb video { width: 100% !important; height: auto !important; display: block !important; }
        #rs-scanner-fb { background: transparent !important; padding: 0 !important; border: none !important; }
      `}</style>
    </div>
  );
}
