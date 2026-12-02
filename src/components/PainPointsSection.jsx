import React from 'react';
import { Settings, PackageCheck, TrendingUp } from 'lucide-react';

const PAIN_POINTS = [
  {
    icon: Settings,
    title: '흩어진 업무와 수작업',
    description: '생산, 재고, 주문 등 업무가 분산되어 체계적인 관리가 어렵습니다.'
  },
  {
    icon: PackageCheck,
    title: '가시성 낮은 재고와 물류',
    description: '실시간 재고와 출고 현황을 파악하기 어려워 운영 리스크가 커집니다.'
  },
  {
    icon: TrendingUp,
    title: '변화에 느린 의사결정',
    description: '정확한 데이터를 한곳에서 보지 못해 빠른 대응이 어렵습니다.'
  }
];

const PainPointsSection = () => {
  return (
    <section className="bg-[#F4F7FB] py-6 sm:py-7 border-b border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4 sm:mb-5">
          <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#0F172A] tracking-tight">
            고객이 마주하는 고민
          </h2>
          <p className="text-sm sm:text-[15px] text-[#475569] font-medium leading-relaxed md:text-right max-w-md">
            식품 제조 기업이 성장하는 과정에서 자주 마주하는
            <br className="hidden sm:inline" /> 업무의 복잡함과 비효율, Linker X가 해결합니다.
          </p>
        </div>

        {/* 3 White Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PAIN_POINTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-slate-200/80 p-4 sm:p-5 shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_30px_rgba(22,104,232,0.08)] hover:-translate-y-0.5 transition-all flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-blue-100 text-[#1668E8] flex items-center justify-center shrink-0">
                  <Icon size={22} strokeWidth={1.9} />
                </div>
                <div>
                  <h3 className="text-base sm:text-[17px] font-extrabold text-[#0F172A] tracking-tight mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-[#64748B] font-medium leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PainPointsSection;
