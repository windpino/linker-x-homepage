import React from 'react';
import { ArrowRight } from 'lucide-react';

const CtaBanner = ({ onOpenDemo }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#1351D8] via-[#1668E8] to-[#0EA5E9] text-white">
      {/* Geometric diagonal cyan accents on right */}
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 overflow-hidden">
        <div className="absolute -right-12 -top-16 h-64 w-64 rotate-45 bg-[#22D3EE]/20 rounded-3xl" />
        <div className="absolute right-24 -bottom-20 h-56 w-56 rotate-45 bg-white/10 rounded-3xl" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 py-6 sm:py-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div>
          <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-snug">
            지금, Linker X로
            <br />
            식품 제조 비즈니스의 업무를 연결하세요
          </h2>
        </div>

        <p className="text-sm sm:text-base text-blue-50/90 font-medium leading-relaxed lg:max-w-sm">
          생산부터 물류, 판매까지
          <br />
          우리 기업에 맞는 ERP를 직접 경험해보세요.
        </p>

        <button
          type="button"
          onClick={onOpenDemo}
          className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 text-[#1668E8] font-bold text-sm px-7 py-3.5 rounded-lg shadow-md transition-all hover:-translate-y-0.5 shrink-0"
        >
          <span>데모 요청</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
};

export default CtaBanner;
