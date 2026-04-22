import React from "react";

export function Shockwave({ triggerKey, center }: { triggerKey: number; center: { x: number; y: number } }) {
  if (triggerKey === 0) return null;
  return (
    <div
      key={triggerKey}
      className="pointer-events-none fixed inset-0 z-0 flex animate-[single-ripple_1s_linear_forwards] items-center justify-center"
      style={{
        WebkitMaskImage: "radial-gradient(circle closest-side, transparent 65%, black 75%, black 85%, transparent 95%)",
        maskImage: "radial-gradient(circle closest-side, transparent 65%, black 75%, black 85%, transparent 95%)",
        WebkitMaskPosition: `${center.x}% ${center.y}%`,
        maskPosition: `${center.x}% ${center.y}%`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
      }}>
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#6792fd] via-[#685cfe] to-[#67cafc] opacity-80"
        style={{
          WebkitMaskImage: "radial-gradient(circle, black 1.5px, transparent 2px)",
          maskImage: "radial-gradient(circle, black 1.5px, transparent 2px)",
          WebkitMaskSize: "14px 14px",
          maskSize: "14px 14px",
        }}
      />
    </div>
  );
}

export function PromptStyles() {
  return (
    <style>{`
      @property --gradient-angle { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
      @keyframes single-ripple {
        0% { mask-size: 200px 200px; -webkit-mask-size: 200px 200px; opacity: 1; }
        100% { mask-size: 200vmax 200vmax; -webkit-mask-size: 200vmax 200vmax; opacity: 0; }
      }
      @keyframes spin-gradient { to { --gradient-angle: 360deg; } }
      .prompt-container-gradient {
        background: conic-gradient(from var(--gradient-angle), #6792fd, #685cfe, #67cafc, #683eff, #678cfd, #6792fd);
        animation: spin-gradient 4s linear infinite;
      }
      .prompt-gradient-overlay { mix-blend-mode: overlay; }
    `}</style>
  );
}
