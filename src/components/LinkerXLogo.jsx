import React from 'react';

const LinkerXLogo = ({ variant = 'light', size = 'md' }) => {
  const isDark = variant === 'dark';
  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 34 : 28;
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="lx-grad-top-left" x1="3" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E40AF" />
            <stop offset="100%" stopColor="#1668E8" />
          </linearGradient>
          <linearGradient id="lx-grad-top-right" x1="33" y1="4" x2="15" y2="21" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
          <linearGradient id="lx-grad-bottom-left" x1="3" y1="32" x2="19" y2="17" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
          <linearGradient id="lx-grad-bottom-right" x1="33" y1="32" x2="17" y2="17" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#1668E8" />
          </linearGradient>
        </defs>

        {/* Top-left to bottom-right ribbon */}
        <path
          d="M4.5 5.5H12.2L19.4 15.1L15.4 20.3L4.5 5.5Z"
          fill="url(#lx-grad-top-left)"
        />
        <path
          d="M16.6 15.7L20.6 20.9L31.5 30.5H23.8L16.6 20.9V15.7Z"
          fill="url(#lx-grad-bottom-right)"
        />
        {/* Bottom-left to top-right ribbon */}
        <path
          d="M23.8 5.5H31.5L12.2 30.5H4.5L23.8 5.5Z"
          fill="url(#lx-grad-top-right)"
        />
        <path
          d="M18 18L12.2 30.5H4.5L14.1 18H18Z"
          fill="url(#lx-grad-bottom-left)"
          opacity="0.92"
        />
      </svg>

      <span
        className={`font-extrabold tracking-tight leading-none ${textSize} ${
          isDark ? 'text-white' : 'text-[#0F172A]'
        }`}
      >
        Linker <span className={isDark ? 'text-[#38BDF8]' : 'text-[#1668E8]'}>X</span>
      </span>
    </div>
  );
};

export default LinkerXLogo;
