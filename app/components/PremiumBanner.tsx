"use client";

export default function PremiumBanner() {
  return (
    <div className="rounded-card bg-accent p-5 flex flex-col gap-3 overflow-hidden relative">
      {/* Decorative chart */}
      <svg
        className="absolute right-2 bottom-2 opacity-20"
        width="80"
        height="50"
        viewBox="0 0 80 50"
      >
        <polyline
          points="0,45 15,35 30,40 45,20 60,25 80,5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>

      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-bg/70">
          Premium Plan
        </p>
        <p className="text-base font-bold text-bg mt-1 leading-tight">
          Get Expert Insights Instantly
        </p>
      </div>

      <button className="w-fit rounded-pill bg-bg px-4 py-2 text-xs font-bold text-accent hover:opacity-90 transition-opacity">
        Upgrade Now
      </button>
    </div>
  );
}
