import { MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const WhatsAppFab = () => {
  const [position, setPosition] = useState({ x: 24, y: 24 });
  const [dragMode, setDragMode] = useState(false);

  const dragging = useRef(false);
  const moved = useRef(false);
  const offset = useRef({ x: 0, y: 0 });
  const holdTimer = useRef<number | null>(null);

  useEffect(() => {
    setPosition({
      x: window.innerWidth - 88,
      y: window.innerHeight - 88,
    });
  }, []);

  const startHold = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();

    holdTimer.current = window.setTimeout(() => {
      setDragMode(true);
      dragging.current = true;
      moved.current = false;

      offset.current = {
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      };
    }, 600);
  };

  const moveFab = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current || !dragMode) return;

    moved.current = true;

    setPosition({
      x: e.clientX - offset.current.x,
      y: e.clientY - offset.current.y,
    });
  };

  const stopDrag = () => {
    if (holdTimer.current) {
      clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }

    dragging.current = false;
  };

  const openWhatsApp = () => {
    if (dragMode || moved.current) return;

    window.open("https://wa.me/919137292573", "_blank");
  };

  const exitDragMode = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setDragMode(false);
    moved.current = false;
  };

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        aria-label="Chat on WhatsApp"
        onPointerDown={startHold}
        onPointerMove={moveFab}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onClick={openWhatsApp}
        style={{
          position: "fixed",
          left: `${position.x}px`,
          top: `${position.y}px`,
          zIndex: 99999,
          cursor: dragMode ? "grabbing" : "pointer",
          userSelect: "none",
          touchAction: "none",
        }}
        className={`flex h-14 w-14 items-center justify-center rounded-full bg-[hsl(142_70%_45%)] text-white shadow-[0_10px_40px_-5px_hsl(142_70%_45%/0.6)] ${
          dragMode ? "ring-4 ring-white/60" : "hover:scale-110"
        }`}
      >
        <span className="absolute inset-0 rounded-full bg-[hsl(142_70%_45%)] animate-ping opacity-30" />
        <MessageCircle className="relative h-6 w-6" />
      </div>

      {dragMode && (
        <button
          type="button"
          onClick={exitDragMode}
          className="fixed bottom-6 left-1/2 z-[100000] -translate-x-1/2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 shadow-lg"
        >
          Done moving
        </button>
      )}
    </>
  );
};