import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { HeroErpDashboard } from './ErpMockupWindow';

const Hero = ({ onOpenDemo }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-[#FFFFFF] to-[#EEF4FB] border-b border-slate-200/70">
      {/* Right-aligned food factory background photo with smooth white left fade */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/hero_factory.jpg"
          alt="식품 제조 생산 라인 현장"
          className="hidden lg:block absolute right-0 top-0 h-full w-[66%] object-cover object-center opacity-90"
        />
        {/* Smooth multi-stop horizontal fade so left typography has crisp contrast */}
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 34%, rgba(255,255,255,0.92) 45%, rgba(255,255,255,0.35) 64%, rgba(248,250,252,0.12) 100%)'
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-5 text-left">
            <span className="inline-block text-sm sm:text-base font-bold text-[#1668E8] tracking-tight mb-3">
              Linker X ERP
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0F172A] tracking-tight leading-[1.2] mb-4">
              업무의 흐름을
              <br />
              하나로 연결하다
            </h1>

            {/* Signature cyan-to-blue gradient bar */}
            <div className="w-40 sm:w-48 h-1 rounded-full bg-gradient-to-r from-[#0EA5E9] via-[#22D3EE] to-[#1668E8] mb-6" />

            <p className="text-base sm:text-[17px] text-[#475569] font-medium leading-relaxed mb-8 max-w-md">
              식품 제조 비즈니스의 생산부터 물류, 판매까지
              <br className="hidden sm:inline" /> 하나로 연결하는 통합 ERP, Linker X
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center gap-2 bg-[#1668E8] hover:bg-[#1255C4] text-white font-bold text-sm sm:text-[15px] px-7 py-3.5 rounded-lg shadow-[0_8px_22px_rgba(22,104,232,0.28)] transition-all hover:-translate-y-0.5"
              >
                <span>데모 요청</span>
                <ArrowRight size={16} />
              </button>

              <a
                href="/docs/LinkerX_ERP_Service_Brochure.html"
                download="LinkerX_ERP_서비스소개서.html"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#0F172A] font-bold text-sm sm:text-[15px] px-6 py-3.5 rounded-lg border border-slate-300 shadow-xs transition-all hover:-translate-y-0.5"
              >
                <span>서비스 소개서 다운로드</span>
                <Download size={16} className="text-slate-600" />
              </a>
            </div>
          </div>

          {/* Right Column: Floating ERP Dashboard Preview */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <HeroErpDashboard />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
